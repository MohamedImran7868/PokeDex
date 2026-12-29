import { css } from "@emotion/react";

/** Colours that change between the light and dark themes, read through `colors` in tokens.ts. */
export const themeVars = css`
  :root {
    color-scheme: light;
    --page: #f8fafc;
    --surface: #ffffff;
    --accent: #ee1515;
    --glass: 255 255 255;
    --glow: rgba(255, 255, 255, 0.45);
    --shine: rgba(255, 255, 255, 0.65);
    --slate-50: #f8fafc;
    --slate-100: #f1f5f9;
    --slate-200: #e2e8f0;
    --slate-300: #cbd5e1;
    --slate-400: #94a3b8;
    --slate-500: #64748b;
    --slate-600: #475569;
    --slate-700: #334155;
    --slate-800: #1e293b;
    --slate-900: #0f172a;
    --rose-50: #fff1f2;
    --rose-200: #fecdd3;
    --rose-600: #e11d48;
    --rose-700: #be123c;
    --amber-50: #fffbeb;
    --amber-100: #fef3c7;
    --good-50: #d1fae5;
    --good-700: #065f46;
    --shadow-card:
      0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.08);
    --shadow-card-hover: 0 12px 40px rgba(15, 23, 42, 0.12);
  }

  :root[data-theme="dark"] {
    color-scheme: dark;
    --page: #0b1120;
    --surface: #151f32;
    --accent: #ff7b7b;
    --glass: 21 31 50;
    --glow: rgba(255, 255, 255, 0.08);
    --shine: rgba(255, 255, 255, 0.14);
    --slate-50: #1b2740;
    --slate-100: #25324c;
    --slate-200: #33425f;
    --slate-300: #4a5b7a;
    --slate-400: #8493ad;
    --slate-500: #a0aec4;
    --slate-600: #b9c4d6;
    --slate-700: #d0d8e5;
    --slate-800: #e2e8f0;
    --slate-900: #f4f7fb;
    --rose-50: #3a1622;
    --rose-200: #6f2539;
    --rose-600: #fb7185;
    --rose-700: #fda4af;
    --amber-50: #33280f;
    --amber-100: #524018;
    --good-50: #0d3b2e;
    --good-700: #6ee7b7;
    --shadow-card:
      0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.35);
    --shadow-card-hover: 0 12px 40px rgba(0, 0, 0, 0.55);
  }
`;
