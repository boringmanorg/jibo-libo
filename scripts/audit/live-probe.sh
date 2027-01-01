#!/usr/bin/env bash
# Live server probe: for each URL, 3 back-to-back requests. Records status, time to first byte,
# total time, size and the caching-related response headers — shows whether pages are cached
# at the edge (repeat requests fast) and what the host sends.
set -uo pipefail
BASE="${BASE_URL:-https://xtsy.one}"
OUT="${OUT_DIR:-probe}"
mkdir -p "$OUT"
URLS="${PROBE_URLS:-/ /stays/best-hostel-in-shillong /xtsy-270 /tours /tours/5n-6d-tawang-tour /living-root-bridges-meghalaya /about/faq /book /guides /destinations/meghalaya/shillong}"
ASSETS="$(curl -s "$BASE/" | grep -oE '/assets/[^" ,]+\.(css|js)' | head -2) $(curl -s "$BASE/" | grep -oE '/assets/[^" ,]+\.(png|webp|avif|svg|woff2)' | sort -u | head -3) /img/o/xtsy-hostel-front-portrait-828.avif /img/pl/vx-dawki-828.webp /fonts/manrope-latin.woff2"
: > "$OUT/probe.tsv"
echo -e "url\ttry\tstatus\tttfb_s\ttotal_s\tbytes\tcache-control\tcf-cache-status\tage\tserver\tx-xtsy-cache\tlink\tetag\tlast-modified\tlocation" >> "$OUT/probe.tsv"
for u in $URLS $ASSETS; do
  for t in 1 2 3; do
    h=$(mktemp)
    m=$(curl -s -o /dev/null -D "$h" -H 'User-Agent: Mozilla/5.0 (Linux; Android 11) xtsy-live-probe' -H 'Accept-Encoding: br, gzip' -w '%{http_code}\t%{time_starttransfer}\t%{time_total}\t%{size_download}' "$(case "$u" in http*) echo "$u";; *) echo "$BASE$u";; esac)")
    g() { grep -i "^$1:" "$h" | head -1 | cut -d' ' -f2- | tr -d '\r' | cut -c1-120; }
    echo -e "$u\t$t\t$m\t$(g cache-control)\t$(g cf-cache-status)\t$(g age)\t$(g server)\t$(g x-xtsy-cache)\t$(g link)\t$(g etag)\t$(g last-modified)\t$(g location)" >> "$OUT/probe.tsv"
    [ "$u" = "/" ] && [ "$t" = 1 ] && cp "$h" "$OUT/home-headers.txt"
    rm -f "$h"
  done
done
column -t -s $'\t' "$OUT/probe.tsv" | cut -c1-260
