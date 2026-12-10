// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Top public pages are identical for every visitor; build them once at publish
    // so visitors skip the server render wait. Never list personalised/private pages.
    pages: [
      "/", "/stays/experience-by-xtsy", "/tours", "/stays/workation", "/tours/destination-wedding-shillong",
      "/stays/best-hostel-in-shillong", "/tours/xtsy-rentals", "/tours/meghalaya-tour-packages", "/guides", "/about/faq",
      // Most visited pages that were still rendered per visit (visitor data, 1–8 Dec 2026). Each was
      // checked to answer 200 and render the same on repeat; add only pages with no dates or
      // availability in their content, and never a page that redirects (it fails the publish).
      "/stays", "/tab-bistro", "/tours/4x4-expedition-meghalaya", "/stays/campsite-dawki", "/stays/female-travellers",
      "/about", "/about/contact", "/destinations/arunachal-pradesh", "/destinations/nagaland", "/destinations/mizoram/reiek",
      "/guides/wedding-catering-services-shillong", "/guides/meghalaya-in-april", "/guides/guwahati-to-tezpur",
      "/guides/solo-travel-hostel-shillong", "/guides/meghalaya-honeymoon-package", "/guides/luxury-resorts-for-couples-shillong",
      "/guides/cafes-in-shillong", "/guides/meghalaya-monsoon-travel-guide", "/guides/things-to-do-in-meghalaya",
      "/guides/meghalaya-itinerary", "/guides/how-to-reach-shillong", "/guides/stay-near-iim-shillong",
      "/guides/best-restaurants-shillong", "/guides/waterfalls-in-meghalaya", "/guides/pre-wedding-shoot-meghalaya",
      "/guides/budget-trip-meghalaya", "/guides/shillong-dormitory", "/guides/elephant-falls-shillong",
    ].map((path) => ({ path, prerender: { outputPath: path === "/" ? "/index.html" : `${path}/index.html` } })),
    // crawlLinks: false — build ONLY the pages above. Crawling wrote ~660 static pages that
    // Cloudflare serves ahead of src/server.ts, and one broken link failed every publish.
    // Not in CI's node-server build: its prerender preview cannot call that server bundle
    // ("server.fetch is not a function") and the job hangs until timeout.
    prerender: { enabled: process.env.NITRO_PRESET !== "node-server", autoStaticPathsDiscovery: false, crawlLinks: false },
  },
  // CI only: hidden source maps so the bundle report can attribute bytes to modules.
  // Normal (Lovable) builds are unchanged.
  vite: {
    // Browser-only grouping: leave Worker bundling and route-level lazy loading intact.
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  { name: "vendor-react", test: /\/node_modules\/(?:react|react-dom|scheduler)\// },
                  // Keep entry-aware groups: a tooltip must not download every optional dialog
                  // or page icon simply because they belong to the same vendor family.
                  { name: "vendor-ui", test: /\/node_modules\/(?:@radix-ui\/|react-remove-scroll|react-style-singleton|use-callback-ref|use-sidecar)/, entriesAware: true },
                  { name: "vendor-icons", test: /\/node_modules\/lucide-react\//, entriesAware: true },
                ],
              },
            },
          },
        },
      },
    },
    build: {
      sourcemap: process.env.ANALYZE_BUNDLE === "1" ? "hidden" : false,
    },
    // Unique per build: the server page cache keys on it, so a new publish never serves old pages.
    define: { __XTSY_BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
  },
});
