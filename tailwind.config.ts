import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: "#0066cc",
          secondary: "#00a8e8",
          success: "#00c853",
          warning: "#ffa726",
          danger: "#ef5350",
        },
      },
    },
  },
  plugins: [],
};
export default config;
