import localFont from "next/font/local";

export const figtree = localFont({
  src: "./font-assets/figtree.woff2",
  weight: "300 900",
  style: "normal",
  variable: "--font-figtree",
  display: "swap",
});

export const fraunces = localFont({
  src: "./font-assets/fraunces.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Native-script fonts — used only where Urdu/Hindi/Bengali text is actually
// rendered. Keep their preloads off so they don’t compete with above-the-fold text.
export const notoUrdu = localFont({
  src: [
    { path: "./font-assets/noto-sans-arabic.woff2", weight: "500" },
    { path: "./font-assets/noto-sans-arabic.woff2", weight: "600" },
  ],
  style: "normal",
  preload: false,
  variable: "--font-noto-urdu",
  display: "swap",
});

export const notoHindi = localFont({
  src: [
    { path: "./font-assets/noto-sans-devanagari.woff2", weight: "500" },
    { path: "./font-assets/noto-sans-devanagari.woff2", weight: "600" },
  ],
  style: "normal",
  preload: false,
  variable: "--font-noto-hindi",
  display: "swap",
});

export const notoBengali = localFont({
  src: [
    { path: "./font-assets/noto-sans-bengali.woff2", weight: "500" },
    { path: "./font-assets/noto-sans-bengali.woff2", weight: "600" },
  ],
  style: "normal",
  preload: false,
  variable: "--font-noto-bengali",
  display: "swap",
});

export const NATIVE_SCRIPT_BY_LOCALE: Record<string, { className: string; dir?: "rtl" }> = {
  ur: { className: notoUrdu.className, dir: "rtl" },
  hi: { className: notoHindi.className },
  bn: { className: notoBengali.className },
};
