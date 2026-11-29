/** Browser-safe: the stable console reference for a guest folio created from a Sheet stay (same stay → same reference, so it is never created twice). */
export function sheetFolioReference(sheetStayId: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < sheetStayId.length; i++) { h ^= sheetStayId.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return `XTSY-SH${h.toString(36).toUpperCase().padStart(7, '0')}`;
}
