import { describe, expect, it } from 'vitest';
import { htmlClasses, pruneCss, requiredClasses } from '@/lib/cssPrune';

const CSS = [
  '@layer theme,base,utilities;',
  '@layer theme{:root{--animate-spin:spin 1s linear infinite;--c:red}}',
  '@layer base{body{margin:0}img{display:block}}',
  '@font-face{font-family:X;src:url(data:font/woff2;base64,AA{}==)}',
  '@keyframes spin{to{transform:rotate(360deg)}}',
  '@keyframes unused-wobble{to{opacity:0}}',
  '@layer utilities{.flex{display:flex}.hidden{display:none}.sm\\:h-12{height:3rem}.w-\\[10px\\]{width:10px}',
  '.a,.b{color:red}.space-y-2>:not(.x){margin:0}:where(.q,.r) p{top:0}.dark .dark\\:text-white{color:#fff}',
  '@media (min-width:640px){.sm\\:px-6{padding:1px}.never{top:1px}}@media print{.print-only{top:0}}}',
].join('');

const HTML = '<html><head></head><body class="dark"><div class="flex sm:h-12 w-[10px] a space-y-2 dark:text-white sm:px-6 [&amp;&gt;svg]:x">x</div></body></html>';

describe('first-paint styles carry only what the page uses', () => {
  it('reads required classes, ignoring those inside :not(), :where() and attribute brackets', () => {
    expect(requiredClasses('.sm\\:h-12:hover')).toEqual(['sm:h-12']);
    expect(requiredClasses('.a:not(.b) [data-x=".c"] .d')).toEqual(['a', 'd']);
    expect(requiredClasses(':where(.q,.r) p')).toEqual([]);
    expect(requiredClasses(':where(.space-y-2>:not(:last-child))')).toEqual(['space-y-2']);
    expect(htmlClasses(HTML).has('[&>svg]:x')).toBe(true);
  });

  it('keeps every rule the page can match and all class-free rules', () => {
    const out = pruneCss(CSS, HTML);
    for (const kept of ['@layer theme,base,utilities;', ':root{--animate-spin', 'body{margin:0}', '@font-face{', '.flex{display:flex}', '.sm\\:h-12{', '.w-\\[10px\\]{', '.a{color:red}', '.space-y-2>:not(.x){', ':where(.q,.r) p{', '.dark .dark\\:text-white{', '.sm\\:px-6{', '@keyframes spin{'])
      expect(out).toContain(kept);
  });

  it('drops rules whose class is nowhere on the page, empty groups and unreferenced keyframes', () => {
    const out = pruneCss(CSS, HTML);
    for (const gone of ['.hidden', '.b', '.never', 'print', 'unused-wobble']) expect(out).not.toContain(gone);
    expect(out.length).toBeLessThan(CSS.length);
  });

  it('keeps start-up classes that are not in the server HTML', () => {
    expect(pruneCss(CSS, HTML, new Set(['hidden']))).toContain('.hidden{display:none}');
  });

  it('preserves the original rule order', () => {
    const out = pruneCss(CSS, HTML);
    expect(out.indexOf('.flex{')).toBeLessThan(out.indexOf('.sm\\:h-12{'));
    expect(out.indexOf('@layer base')).toBeLessThan(out.indexOf('@layer utilities'));
  });
});
