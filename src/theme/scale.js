import { Dimensions, PixelRatio, StyleSheet } from 'react-native';

// The Figma frames are 412pt wide. Every style is scaled by the real screen
// width so the layout keeps the design's proportions on any phone
// (e.g. 0.87× on a 360dp device). Capped so tablets don't get giant UI.
export const DESIGN_WIDTH = 412;
const screenWidth = Math.min(
  Dimensions.get('window').width,
  Dimensions.get('window').height,
);
export const SCALE = Math.min(screenWidth / DESIGN_WIDTH, 1.25);

/** Scale a Figma measurement to the device. */
export const s = value => PixelRatio.roundToNearestPixel(value * SCALE);

const SCALED_KEYS = new Set([
  'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight',
  'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight',
  'marginHorizontal', 'marginVertical', 'marginStart', 'marginEnd',
  'padding', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight',
  'paddingHorizontal', 'paddingVertical', 'paddingStart', 'paddingEnd',
  'top', 'bottom', 'left', 'right', 'start', 'end',
  'gap', 'rowGap', 'columnGap',
  'borderRadius', 'borderTopLeftRadius', 'borderTopRightRadius',
  'borderBottomLeftRadius', 'borderBottomRightRadius',
  'fontSize', 'lineHeight', 'letterSpacing',
]);

// "0px 4px 4px 0px rgba(...)" -> scaled px values
const scaleShadow = value =>
  value.replace(/(-?\d*\.?\d+)px/g, (_, n) => `${s(Number(n))}px`);

const scaleTranslate = transform =>
  transform.map(entry => {
    const [key] = Object.keys(entry);
    return (key === 'translateX' || key === 'translateY') &&
      typeof entry[key] === 'number'
      ? { [key]: s(entry[key]) }
      : entry;
  });

export function scaleStyle(style) {
  const out = {};
  Object.keys(style).forEach(key => {
    const value = style[key];
    if (typeof value === 'number' && SCALED_KEYS.has(key)) {
      out[key] = s(value);
    } else if (key === 'boxShadow' && typeof value === 'string') {
      out[key] = scaleShadow(value);
    } else if (key === 'transform' && Array.isArray(value)) {
      out[key] = scaleTranslate(value);
    } else {
      out[key] = value;
    }
  });
  return out;
}

/** Drop-in replacement for StyleSheet.create that scales Figma units. */
export function createStyles(styles) {
  const scaled = {};
  Object.keys(styles).forEach(name => {
    scaled[name] = scaleStyle(styles[name]);
  });
  return StyleSheet.create(scaled);
}
