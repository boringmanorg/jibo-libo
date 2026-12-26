// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { prerenderPaths } from "./scripts/prerenderPages";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Every public page is identical for every visitor, so all of them are built once at publish
    // and visitors skip the server render wait (list and exceptions: scripts/prerenderPages.ts).
    pages: prerenderPaths().map((path) => ({ path, prerender: { outputPath: path === "/" ? "/index.html" : `${path}/index.html` } })),
    // crawlLinks: false — build ONLY the pages above. Crawling wrote ~660 static pages that
    // Cloudflare serves ahead of src/server.ts, and one broken link failed every publish.
    // failOnError: false, maxRedirects: 0 — a page that errors or forwards is left to the server
    // instead of failing the publish or saving another page's words under its address.
    // Not in CI's node-server build: its prerender preview cannot call that server bundle
    // ("server.fetch is not a function") and the job hangs until timeout.
    prerender: { enabled: process.env.NITRO_PRESET !== "node-server", autoStaticPathsDiscovery: false, crawlLinks: false, failOnError: false, retryCount: 1, maxRedirects: 0 },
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
    // The year in titles is fixed at publish too: a pre-built page and the visitor's browser must
    // agree on it, or pages built in December would clash with themselves on 1 January.
    define: { __XTSY_BUILD_ID__: JSON.stringify(Date.now().toString(36)), __XTSY_BUILD_YEAR__: JSON.stringify(new Date().getUTCFullYear()) },
  },
});
