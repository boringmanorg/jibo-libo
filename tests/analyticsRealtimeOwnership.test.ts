import { describe, expect, it, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import {
  isValidSessionId,
  signSessionToken,
  verifySessionToken,
} from "../supabase/functions/_shared/sessionToken";

const SIGNING = "test-signing-value";

describe("analytics session token", () => {
  it("verifies only the token issued for that session id", async () => {
    const t = await signSessionToken(SIGNING, "s_abcdef123456");
    expect(t).toMatch(/^[0-9a-f]{64}$/);
    expect(await verifySessionToken(SIGNING, "s_abcdef123456", t)).toBe(true);
    expect(await verifySessionToken(SIGNING, "s_other_session", t)).toBe(false);
    expect(
      await verifySessionToken("another-value", "s_abcdef123456", t),
    ).toBe(false);
  });
  it("rejects missing, malformed and forged tokens", async () => {
    for (const bad of [
      undefined,
      null,
      "",
      "x",
      42,
      "0".repeat(64),
      "G".repeat(64),
    ]) {
      expect(await verifySessionToken(SIGNING, "s_abcdef123456", bad)).toBe(
        false,
      );
    }
    expect(
      await verifySessionToken(
        "",
        "s_abcdef123456",
        await signSessionToken(SIGNING, "s_abcdef123456"),
      ),
    ).toBe(false);
  });
  it("accepts only plain session ids", () => {
    expect(isValidSessionId("s_" + "a".repeat(32))).toBe(true);
    for (const bad of [
      "",
      "short",
      "has space here",
      "x'; drop",
      "a".repeat(129),
      7,
      null,
    ])
      expect(isValidSessionId(bad)).toBe(false);
  });
});

describe("track-analytics realtime handler", () => {
  const src = readFileSync(
    "supabase/functions/track-analytics/index.ts",
    "utf8",
  );
  const block = src.slice(
    src.indexOf("case 'realtime':"),
    src.indexOf("case 'error':"),
  );
  const pageview = src.slice(
    src.indexOf("case 'pageview':"),
    src.indexOf("case 'pageview-end':"),
  );

  it("records a page view for an existing session only after the session token verifies", () => {
    const guard = pageview.indexOf(
      "if (existingSession && !(await verifySessionToken(",
    );
    expect(guard).toBeGreaterThan(-1);
    expect(pageview.slice(guard, guard + 200)).toMatch(/\)\)\) \{\s*break;/);
    expect(pageview.indexOf("from('analytics_pageviews').insert(")).toBeGreaterThan(guard);
    expect(pageview).toMatch(/issuedProof = await signSessionToken\(/);
  });
  it("the public tracker never deletes visitor activity", () => {
    expect(src).not.toMatch(/cleanup_stale_realtime_visitors/);
    expect(src).not.toMatch(/\.delete\(\)/);
  });

  it("overwrites a row only after the session token verifies", () => {
    expect(block).toMatch(/verifySessionToken\(/);
    const overwrite = block.indexOf(
      "upsert(row, { onConflict: 'session_id' })",
    );
    expect(overwrite).toBeGreaterThan(block.indexOf("verifySessionToken("));
    expect(overwrite).toBeLessThan(block.indexOf("} else {"));
  });
  it("without a token it can only insert a new row", () => {
    const elseBranch = block.slice(block.indexOf("} else {"));
    expect(elseBranch).toMatch(/ignoreDuplicates: true/);
    expect(elseBranch).not.toMatch(/\.update\(/);
  });
  it("no other unguarded analytics_realtime writes remain", () => {
    const re = /from\('analytics_realtime'\)\s*\.(upsert|update|insert)/g;
    // exactly the two in the realtime handler: owner refresh and insert-only
    expect((src.match(re) ?? []).length).toBe(2);
    expect((block.match(re) ?? []).length).toBe(2);
  });
});

describe("client token storage", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    (globalThis as { sessionStorage?: unknown }).sessionStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
  });
  it("remembers the token per session and adds it to realtime pings and page views only", async () => {
    const m = await import("../src/lib/analyticsSessionToken");
    const tok = "a".repeat(64);
    m.rememberSessionToken("s_one_session", {
      success: true,
      sessionToken: tok,
    });
    expect(
      m.withSessionToken("realtime", { sessionId: "s_one_session" }),
    ).toEqual({ sessionId: "s_one_session", sessionToken: tok });
    expect(
      m.withSessionToken("realtime", { sessionId: "s_new_session" }),
    ).toEqual({ sessionId: "s_new_session" });
    expect(
      m.withSessionToken("pageview", { sessionId: "s_one_session" }),
    ).toEqual({ sessionId: "s_one_session", sessionToken: tok });
    expect(
      m.withSessionToken("event", { sessionId: "s_one_session" }),
    ).toEqual({ sessionId: "s_one_session" });
    m.rememberSessionToken("s_one_session", { sessionToken: "not-hex" });
    expect(m.readSessionToken("s_one_session")).toBe(tok);
  });
  it("new session ids are random, not time-based", async () => {
    const { newAnalyticsSessionId } =
      await import("../src/lib/analyticsSessionToken");
    const a = newAnalyticsSessionId();
    expect(a).toMatch(/^s_[0-9a-f]{32}$/);
    expect(isValidSessionId(a)).toBe(true);
    expect(newAnalyticsSessionId()).not.toBe(a);
  });
  it("consent withdrawal clears the token", () => {
    expect(readFileSync("src/lib/consent.ts", "utf8")).toMatch(
      /'xtsy_session_token'/,
    );
  });
});

describe("generate-invoice pricing", () => {
  const inv = readFileSync("supabase/functions/generate-invoice/index.ts", "utf8");
  it("rejects an unknown room instead of trusting the caller's price", () => {
    const lookup = inv.indexOf(".from('room_types')");
    const create = inv.indexOf("rpc('create_booking_with_invoice'");
    const between = inv.slice(lookup, create);
    expect(lookup).toBeGreaterThan(-1);
    expect(between).toMatch(/if \(!rt \|\| !Number\.isFinite\(storedRate\) \|\| storedRate <= 0\) \{[^}]*return rejectPricing\(/);
    expect(between).toMatch(/if \(rtError\) \{[^}]*return rejectPricing\(/);
    expect(between).toMatch(/data\.ratePerNight = storedRate;/);
    expect(between).not.toMatch(/non-fatal/);
  });
});
