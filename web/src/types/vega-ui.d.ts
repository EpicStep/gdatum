// @vega-ui/theme-core ships only a stylesheet ("exports": {".": "./src/index.css"}), and its bare
// specifier has no .css extension for the *.css declarations from Next.js to match. TypeScript 6
// checks side-effect imports (noUncheckedSideEffectImports), so tell it the module exists.
declare module '@vega-ui/theme-core';
