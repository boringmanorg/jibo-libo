import { describe, expect, it } from "vitest";
import server from "@/server";
import {
  ZIMMERSTACK_BOOKING_URL,
  buildZimmerstackBookingUrl,
  zimmerstackBookingRedirect,
} from "@/booking/zimmerstackBooking";

describe("XTSY hosted Zimmerstack booking handoff", () => {
  it("builds the verified hosted booking URL with guest defaults", () => {
    const url = new URL(buildZimmerstackBookingUrl());
    expect(url.origin + url.pathname).toBe(ZIMMERSTACK_BOOKING_URL);
    expect(url.searchParams.get("adults")).toBe("2");
    expect(url.searchParams.get("children")).toBe("0");
  });

  it("redirects a real HTTP /book request before the legacy SSR page can render", async () => {
    const response = await server.fetch(
      new Request("https://xtsy.one/book?checkIn=2026-12-03&checkOut=2026-12-04&adults=3&children=1"),
      {},
      {},
    );
    expect(response.status).toBe(302);
    const target = new URL(response.headers.get("location")!);
    expect(target.origin + target.pathname).toBe(ZIMMERSTACK_BOOKING_URL);
    expect(target.searchParams.get("adults")).toBe("3");
    expect(target.searchParams.get("children")).toBe("1");
  });

  it("preserves valid dates and guest counts from the XTSY booking entry", () => {
    const response = zimmerstackBookingRedirect(new Request(
      "https://xtsy.one/book?checkIn=2026-12-03&checkOut=2026-12-04&adults=3&children=1",
    ));
    expect(response?.status).toBe(302);
    const target = new URL(response!.headers.get("location")!);
    expect(target.origin + target.pathname).toBe(ZIMMERSTACK_BOOKING_URL);
    expect(target.searchParams.get("checkIn")).toBe("2026-12-03");
    expect(target.searchParams.get("checkOut")).toBe("2026-12-04");
    expect(target.searchParams.get("adults")).toBe("3");
    expect(target.searchParams.get("children")).toBe("1");
    expect(response?.headers.get("cache-control")).toContain("no-store");
  });

  it("handles the trailing slash and clamps guest counts to supported bounds", () => {
    const response = zimmerstackBookingRedirect(new Request(
      "https://xtsy.one/book/?adults=99&children=11",
    ));
    const target = new URL(response!.headers.get("location")!);
    expect(target.searchParams.get("adults")).toBe("20");
    expect(target.searchParams.get("children")).toBe("10");
  });

  it("drops impossible calendar dates instead of forwarding malformed dates", () => {
    const response = zimmerstackBookingRedirect(new Request(
      "https://xtsy.one/book?checkIn=2026-02-30&checkOut=2026-03-01",
    ));
    const target = new URL(response!.headers.get("location")!);
    expect(target.searchParams.has("checkIn")).toBe(false);
    expect(target.searchParams.get("checkOut")).toBe("2026-03-01");
  });

  it("keeps Dawki and Shnonpedeng partner enquiries on XTSY", () => {
    for (const location of ["shnonpedeng", "dawki"]) {
      expect(zimmerstackBookingRedirect(new Request(
        `https://xtsy.one/book?location=${location}`,
      ))).toBeNull();
    }
  });

  it("does not capture nested booking routes or unrelated pages", () => {
    for (const path of ["/book/select", "/book/campsite", "/stays", "/"]) {
      expect(zimmerstackBookingRedirect(new Request(`https://xtsy.one${path}`))).toBeNull();
    }
  });

  it("ignores invalid guest values and falls back safely", () => {
    const response = zimmerstackBookingRedirect(new Request(
      "https://xtsy.one/book?adults=abc&children=-2",
    ));
    const target = new URL(response!.headers.get("location")!);
    expect(target.searchParams.get("adults")).toBe("2");
    expect(target.searchParams.get("children")).toBe("0");
  });
});
