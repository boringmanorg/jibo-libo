import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import server from "@/server";
import { BOOKING_URL } from "@/data/booking";
import {
  ZIMMERSTACK_BOOKING_URL,
  buildZimmerstackBookingUrl,
  zimmerstackBookingRedirect,
} from "@/booking/zimmerstackBooking";

const loc = (r: Response | null) => r?.headers.get("location") ?? "";

describe("bookings go to ZimmerStack (owner, 3 Dec 2026)", () => {
  it("sends a visit without dates to the ZimmerStack property page", () => {
    expect(BOOKING_URL).toBe("https://xtsy-travellers-hostel.zimmerstack.site/");
    expect(buildZimmerstackBookingUrl()).toBe(BOOKING_URL);
    expect(loc(zimmerstackBookingRedirect(new Request("https://xtsy.one/book")))).toBe(BOOKING_URL);
  });

  it("redirects a real HTTP /book request with dates before anything renders, keeping dates and guests", async () => {
    const response = await server.fetch(
      new Request("https://xtsy.one/book?checkIn=2026-12-03&checkOut=2026-12-04&adults=3&children=1"),
      {},
      {},
    );
    expect(response.status).toBe(302);
    expect(response.headers.get("cache-control")).toContain("no-store");
    const target = new URL(loc(response));
    expect(target.origin + target.pathname).toBe(ZIMMERSTACK_BOOKING_URL);
    expect(Object.fromEntries(target.searchParams)).toEqual({ checkIn: "2026-12-03", checkOut: "2026-12-04", adults: "3", children: "1" });
  });

  it("clamps guest counts and falls back on bad values", () => {
    const a = new URL(loc(zimmerstackBookingRedirect(new Request("https://xtsy.one/book/?checkIn=2026-12-03&checkOut=2026-12-05&adults=99&children=11"))));
    expect([a.searchParams.get("adults"), a.searchParams.get("children")]).toEqual(["20", "10"]);
    const b = new URL(loc(zimmerstackBookingRedirect(new Request("https://xtsy.one/book?checkIn=2026-12-03&checkOut=2026-12-05&adults=abc&children=-2"))));
    expect([b.searchParams.get("adults"), b.searchParams.get("children")]).toEqual(["2", "0"]);
  });

  it("sends impossible or reversed dates to the property page instead", () => {
    expect(loc(zimmerstackBookingRedirect(new Request("https://xtsy.one/book?checkIn=2026-02-30&checkOut=2026-03-01")))).toBe(BOOKING_URL);
    expect(loc(zimmerstackBookingRedirect(new Request("https://xtsy.one/book?checkIn=2026-03-05&checkOut=2026-03-01")))).toBe(BOOKING_URL);
  });

  it("sends the old booking pages to ZimmerStack too", () => {
    for (const path of ["/book/select", "/book/manage", "/book/confirmation?ref=XTSY-ABCDE"]) {
      const r = zimmerstackBookingRedirect(new Request(`https://xtsy.one${path}`));
      expect(r?.status).toBe(302);
      expect(loc(r)).toBe(BOOKING_URL);
    }
  });

  it("sends camping to the camp page, which books on WhatsApp", () => {
    for (const path of ["/book/campsite", "/book?location=shnonpedeng", "/book?location=dawki"]) {
      const r = zimmerstackBookingRedirect(new Request(`https://xtsy.one${path}`));
      expect(r?.status).toBe(301);
      expect(loc(r)).toBe("/stays/campsite-dawki");
    }
  });

  it("leaves every other page alone", () => {
    for (const path of ["/", "/stays", "/book-hostel-shillong", "/booking", "/stays/experience-by-xtsy"]) {
      expect(zimmerstackBookingRedirect(new Request(`https://xtsy.one${path}`))).toBeNull();
    }
  });

  it("the homepage has one Book now button and no date search", () => {
    const hero = readFileSync("src/components/v2/home/HomeHero.tsx", "utf8");
    expect(hero).toContain("href={BOOKING_URL}");
    expect(hero).not.toMatch(/type="date"|Check availability|Find your stay/);
  });
});
