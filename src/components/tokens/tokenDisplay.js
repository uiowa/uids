// Shared by the Tokens stories and the component token pages, so every token page
// looks the same.
import './tokenDisplay.scss';

export const TYPOGRAPHY_CHANNELS = [
  { name: 'font-family', property: 'fontFamily' },
  { name: 'font-weight', property: 'fontWeight' },
  { name: 'font-size', property: 'fontSize' },
  { name: 'letter-spacing', property: 'letterSpacing' },
  { name: 'line-height', property: 'lineHeight' },
];

/** A typography channel's name (font-size) to its CSS property in a style object (fontSize). */
export const CHANNEL_PROPERTY = Object.fromEntries(TYPOGRAPHY_CHANNELS.map(({ name, property }) => [name, property]));

/** A semantic token's declared value is a var() reference; the reader wants the primitive's name. */
export const primitiveOf = (declared) => declared.replace(/^var\(\s*/, '').replace(/\s*\)$/, '');

export const computedValue = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
