import { createLightTheme } from '@fluentui/react-components';

/**
 * THOZHIL cobalt brand color ramp calibrated for Microsoft Fluent UI v9.
 * Center stop (80) aligns with primary brand accent #0062D1.
 */
export const thozhilBrandRamp = {
  10: '#02152E',
  20: '#07244B',
  30: '#09346D',
  40: '#08418B',
  50: '#054CA5',
  60: '#0056BF',
  70: '#005DCE',
  80: '#0062D1',
  90: '#1D74DC',
  100: '#3D89E3',
  110: '#5D9EE8',
  120: '#7FB3EE',
  130: '#A3C8F3',
  140: '#C5DCF8',
  150: '#DFECFC',
  160: '#EAF2FE',
};

export const thozhilLightTheme = {
  ...createLightTheme(thozhilBrandRamp),
  fontFamilyBase: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  colorBrandBackground: '#0062D1',
  colorBrandBackgroundHover: '#004EA8',
  colorBrandBackgroundPressed: '#003E85',
  colorBrandForeground1: '#0062D1',
  colorBrandForegroundLink: '#0062D1',
  colorBrandForegroundLinkHover: '#004EA8',
  colorNeutralStroke1: '#E5E7EB',
  colorNeutralStroke2: '#E5E7EB',
  borderRadiusMedium: '10px',
  borderRadiusLarge: '14px',
};
