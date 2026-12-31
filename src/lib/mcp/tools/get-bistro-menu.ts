import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { DIET_LABEL, menuSections, SERVING_LABEL } from "../../../data/tabBistroMenu";
import { BISTRO_HOURS_SENTENCE } from "../../../data/tabBistroHours";

export default defineTool({
  name: "get_bistro_menu",
  title: "Get TAB Bistro menu",
  description:
    "Get the TAB Bistro by XTSY menu (Shillong) — breakfast, sandwiches, coffee, South Indian, Indian, biryani, Chinese, tandoori, pasta and desserts, with INR prices, veg / egg / non-veg markers and serving times. Optionally filter to one menu section.",
  inputSchema: {
    section: z
      .string()
      .optional()
      .describe("Optional section id or label to filter, e.g. 'breakfast' or 'tandoori'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ section }) => {
    const q = section?.trim().toLowerCase();
    const sections = q
      ? menuSections.filter(
          (s) => s.id.toLowerCase() === q || s.label.toLowerCase() === q,
        )
      : menuSections;

    if (q && sections.length === 0) {
      return {
        content: [{ type: "text", text: `No menu section matches "${section}".` }],
        isError: true,
      };
    }

    const text = sections
      .map((s) => {
        const cats = s.categories
          .map(
            (c) =>
              `  ${c.title}:\n` +
              c.items.map((it) => `    - ${it.name} — ${it.price} (${DIET_LABEL[it.diet]})`).join("\n"),
          )
          .join("\n");
        return `${s.label} (${SERVING_LABEL[s.serving]}${s.note ? `; ${s.note}` : ""})\n${cats}`;
      })
      .join("\n\n");

    return {
      content: [{ type: "text", text: `TAB Bistro by XTSY menu. ${BISTRO_HOURS_SENTENCE}\n\n${text}` }],
      structuredContent: JSON.parse(JSON.stringify({ sections })),
    };
  },
});
