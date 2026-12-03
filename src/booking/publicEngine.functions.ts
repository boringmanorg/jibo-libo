/**
 * Public server functions for the guest booking engine. They run on the server with the
 * service-role client; guests never touch the database directly (the be_ tables are closed by RLS).
 */
import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { z } from 'zod';
import { dobSchema } from '@/checkin/guestDob';
import { PAYMENT_METHODS, type PaymentMethod } from './payments/fees';

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const method = z.enum(PAYMENT_METHODS.map((m) => m.id) as [PaymentMethod, ...PaymentMethod[]]);
const rooms = z.array(z.object({ roomTypeId: z.string().max(60), units: z.number().int().min(1).max(8), guests: z.number().int().min(1).max(24) })).min(1).max(7);

/** Only our own hosts become payment return URLs (a forged Host header cannot redirect guests away). */
export function trustedOrigin(url: string | undefined): string {
  try {
    const u = new URL(url ?? '');
    if (u.hostname === 'xtsy.one' || u.hostname === 'www.xtsy.one' || u.hostname.endsWith('.lovable.app') || u.hostname === 'localhost') return u.origin;
  } catch {
    /* fall through */
  }
  return 'https://xtsy.one';
}

async function deps() {
  const { getServiceClient } = await import('@/admin/serviceClient.server');
  return { db: getServiceClient(), env: process.env, now: new Date() };
}

async function asResult<T>(fn: () => Promise<T>): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  const { EngineError } = await import('./publicEngine.core');
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    return { ok: false, error: e instanceof EngineError || e instanceof Error ? e.message : 'Something went wrong.' };
  }
}

export const getEngineStatus = createServerFn({ method: 'GET' }).handler(async () => {
  const core = await import('./publicEngine.core');
  return core.engineStatus(await deps());
});

export const getBookPageDataFn = createServerFn({ method: 'GET' }).handler(async () => {
  const core = await import('./publicEngine.core');
  return core.bookPageData(await deps());
});

export const searchStaysFn = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ checkIn: date, checkOut: date }))
  .handler(async ({ data }) => {
    const core = await import('./publicEngine.core');
    return asResult(async () => core.searchStays(await deps(), data));
  });

const breakfast = z.array(z.object({ item: z.string().max(80), qty: z.number().int().min(1).max(20) })).max(30);

export const quoteFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ checkIn: date, checkOut: date, rooms, breakfast, method }))
  .handler(async ({ data }) => {
    const core = await import('./publicEngine.core');
    const { settingsFromRow } = await import('./consoleSettings');
    return asResult(async () => {
      const d = await deps();
      core.validateDates(data.checkIn, data.checkOut, d.now);
      const row = d.db ? (await d.db.from('be_settings').select('*').eq('id', 1).maybeSingle()).data : null;
      return core.quoteCheckout(data, settingsFromRow(row), await core.stayRateFor(d, data.checkIn as never, data.checkOut as never));
    });
  });

export const startCheckoutFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    checkIn: date, checkOut: date, rooms, breakfast, method,
    guest: z.object({
      name: z.string().trim().min(2).max(120),
      phone: z.string().trim().min(10).max(20),
      email: z.string().trim().max(160),
      gender: z.enum(['female', 'male', 'other']),
      nationality: z.string().trim().max(60),
      dob: dobSchema,
    }),
    policyAccepted: z.boolean(), femaleOnlyAck: z.boolean().optional(), skyViewAck: z.boolean().optional(),
    botToken: z.string().max(2048).optional(),
  }))
  .handler(async ({ data }) => {
    const core = await import('./publicEngine.core');
    const req = getRequest();
    const ip = req?.headers.get('cf-connecting-ip') ?? req?.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ?? undefined;
    return asResult(async () => core.startCheckout(await deps(), data, trustedOrigin(req?.url), ip));
  });

export const getPublicBookingFn = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ ref: z.string().max(20) }))
  .handler(async ({ data }) => {
    const core = await import('./publicEngine.core');
    return core.publicBooking(await deps(), data.ref.toUpperCase());
  });

/** Public half of the bot check, or null when it is not set up. */
export const getBotCheckConfigFn = createServerFn({ method: 'GET' }).handler(async () => {
  const { botCheckSiteKey } = await import('./botCheck');
  return { siteKey: botCheckSiteKey(process.env) };
});

/**
 * Saves the enquiry before WhatsApp opens; hostel room availability is checked again server-side.
 */
export const recordEnquiryFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    reference: z.string().regex(/^XTSY-[A-Z0-9]{5}$/),
    kind: z.enum(['stay', 'camp']),
    name: z.string().trim().min(2).max(120),
    phone: z.string().trim().min(10).max(20),
    checkIn: date, checkOut: date,
    guests: z.number().int().min(1).max(60),
    summary: z.string().trim().min(1).max(1500),
    estimate: z.number().min(0).max(10_000_000),
    rooms: rooms.optional(),
    dob: dobSchema,
    email: z.string().trim().email().max(160).optional(),
  }))
  .handler(async ({ data }) => {
    const { recordEnquiry } = await import('./enquiryInbox.server');
    const req = getRequest();
    const ip = req?.headers.get('cf-connecting-ip') ?? req?.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ?? undefined;
    try {
      const d = await deps();
      if (!d.db) return { saved: false, reason: 'Availability is temporarily unavailable. Please try again.' };
      if (data.kind === 'stay') {
        const core = await import('./publicEngine.core');
        const { staticSearch } = await import('./staticSearch');
        const { enquiryAvailabilityProblem } = await import('./enquiryAvailability');
        const { checkIn, checkOut } = core.validateDates(data.checkIn, data.checkOut, d.now);
        const { LIVE_AVAILABILITY_ON_BOOK } = await import('./liveAvailability');
        const [sheet, profile] = await Promise.all([
          LIVE_AVAILABILITY_ON_BOOK ? core.loadSheetAvailability(d) : Promise.resolve({}),
          d.db.from('be_property_profiles').select('hidden_room_types').eq('property_id', 'XTSY-SHL-HOSTEL').maybeSingle(),
        ]);
        if (profile.error) return { saved: false, reason: 'Availability could not be checked. Please try again.' };
        const closures = LIVE_AVAILABILITY_ON_BOOK ? await core.loadClosures(d, sheet) : [];
        const search = staticSearch(checkIn, checkOut, {}, closures, sheet, d.now, [], !LIVE_AVAILABILITY_ON_BOOK);
        const problem = enquiryAvailabilityProblem({ ...data, rooms: data.rooms ?? [] }, search.rooms, sheet, profile.data?.hidden_room_types ?? [], d.now);
        if (problem) return { saved: false, reason: problem };
      }
      return await recordEnquiry(d.db, data, ip);
    } catch {
      return { saved: false, reason: 'The enquiry could not be saved. Please check the dates and try again.' };
    }
  });


// ---------------------------------------------------------------- Manage my booking (/book/manage)

const manageInput = z.object({ reference: z.string().trim().min(5).max(20), phone: z.string().trim().min(10).max(20) });
const clientIp = () => {
  const req = getRequest();
  return req?.headers.get('cf-connecting-ip') ?? req?.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ?? undefined;
};

/** POST so the phone number never sits in a URL or a cache. */
export const manageLookupFn = createServerFn({ method: 'POST' })
  .inputValidator(manageInput)
  .handler(async ({ data }) => {
    const m = await import('./manageBooking.server');
    const t = await import('./manageToken.server');
    return asResult(async () => {
      const booking = await m.manageLookup(await deps(), data.reference, data.phone, clientIp());
      return { ...booking, changeToken: t.issueChangeToken(data.reference) };
    });
  });

const dobInput = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const payBalanceFn = createServerFn({ method: 'POST' })
  .inputValidator(manageInput.extend({ dob: dobInput }))
  .handler(async ({ data }) => {
    const m = await import('./manageBooking.server');
    return asResult(async () => m.payBalance(await deps(), data.reference, data.phone, data.dob, clientIp()));
  });

export const requestDateChangeFn = createServerFn({ method: 'POST' })
  .inputValidator(manageInput.extend({ dob: dobInput, checkIn: date, checkOut: date, note: z.string().max(300).optional(), changeToken: z.string().min(20).max(500) }))
  .handler(async ({ data }) => {
    const m = await import('./manageBooking.server');
    const t = await import('./manageToken.server');
    if (!t.verifyChangeToken(data.changeToken, data.reference)) {
      return { ok: false as const, error: 'Please look up your booking again before changing dates.' };
    }
    return asResult(async () => m.requestDateChange(await deps(), data.reference, data.phone, data.dob, clientIp(), data.checkIn, data.checkOut, data.note));
  });

/** Booking-page step log for Live insights: anonymous, one row per visit and step. */
export const trackLiveStageFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    session: z.string().uuid(),
    propertyId: z.string().regex(/^[A-Z0-9-]{3,40}$/),
    stage: z.enum(['view', 'rooms', 'details', 'contacted']),
    reference: z.string().regex(/^XTSY-[A-Z0-9]{5}$/).optional(),
  }))
  .handler(async ({ data }) => {
    const { getServiceClient } = await import('@/admin/serviceClient.server');
    const db = getServiceClient();
    if (!db) return { ok: false };
    const dup = await db.from('be_live_events').select('id').eq('session_id', data.session).eq('property_id', data.propertyId).eq('stage', data.stage).limit(1);
    if (dup.data?.length) return { ok: true };
    const { error } = await db.from('be_live_events').insert({ session_id: data.session, property_id: data.propertyId, stage: data.stage, reference: data.reference ?? null });
    return { ok: !error };
  });
