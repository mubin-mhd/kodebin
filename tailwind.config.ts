import type { Config } from "tailwindcss";
import { designSystemTailwindPreset } from "./src/design-system/theme/tailwind-preset";

export default {
  presets: [designSystemTailwindPreset],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {},
  plugins: []
} satisfies Config;
