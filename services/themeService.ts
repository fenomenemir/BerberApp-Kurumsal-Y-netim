import { ThemeColor } from "../types";

export const THEME_COLORS: Record<ThemeColor, Record<string, string>> = {
  orange: {
    50: '#fff7ed',
    100: '#ffedd5',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    900: '#7c2d12',
  },
  green: {
    50: '#f0fdf4',
    100: '#dcfce7',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    900: '#14532d',
  },
  blue: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    900: '#0c4a6e',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    900: '#0f172a',
  },
  zinc: {
    50: '#fafafa',
    100: '#f4f4f5',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    900: '#18181b',
  }
};

export const generateThemeStyles = (color: ThemeColor): string => {
  const palette = THEME_COLORS[color];
  return `
    :root {
      --brand-50: ${palette[50]};
      --brand-100: ${palette[100]};
      --brand-500: ${palette[500]};
      --brand-600: ${palette[600]};
      --brand-700: ${palette[700]};
      --brand-900: ${palette[900]};
    }
  `;
};