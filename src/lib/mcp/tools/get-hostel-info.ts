import { defineTool } from "@lovable.dev/mcp-js";

const HOSTEL_INFO = {
  brand: "XTSY",
  poweredBy: "Powered by XTSY Ventures Private Limited",
  location: "Shillong, Meghalaya, Northeast India",
  whatsapp: "+91 88373 17070",
  bookingUrl: "https://xtsy.one/book",
  properties: [
    {
      name: "XTSY Travellers Hostel",
      tagline: "Northeast India's Best Budget Accommodation",
      about:
        "NEITA 2025-nominated backpacker hostel in New Shillong Township — female-safe. Check-in is from 12 PM until 11:30 PM; the gate opens at 9 AM.",
    },
    {
      name: "Experience by XTSY",
      tagline: "A panoramic glass suite for couples",
      about:
        "A panoramic glass suite for couples, anniversaries and slow stays at XTSY Travellers Hostel, New Shillong Township. Sky views depend on the weather and are not guaranteed.",
    },
  ],
  awards: [
    "Nominated: Best Budget-Friendly Accommodation, Northeast India Tourism Awards (NEITA 2025)",
    "Rated 4.7★ on Google from 267 reviews",
    "India's Most Romantic Couple En-suite (Experience by XTSY)",
  ],
};

export default defineTool({
  name: "get_hostel_info",
  title: "Get XTSY hostel & brand info",
  description:
    "Get an overview of XTSY's Shillong properties (XTSY Travellers Hostel and Experience by XTSY), awards, contact WhatsApp and the online booking link.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const text =
      `${HOSTEL_INFO.brand} — ${HOSTEL_INFO.location}\n${HOSTEL_INFO.poweredBy}\n\n` +
      HOSTEL_INFO.properties
        .map((p) => `${p.name} — ${p.tagline}\n${p.about}`)
        .join("\n\n") +
      `\n\nAwards:\n${HOSTEL_INFO.awards.map((a) => `- ${a}`).join("\n")}\n\n` +
      `WhatsApp: ${HOSTEL_INFO.whatsapp}\nBook online: ${HOSTEL_INFO.bookingUrl}`;
    return {
      content: [{ type: "text", text }],
      structuredContent: HOSTEL_INFO,
    };
  },
});
