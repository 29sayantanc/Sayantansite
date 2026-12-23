import localFont from "next/font/local";

// Anek by Ek Type (SIL Open Font Licence): one family across Indian scripts.
export const latin = localFont({
  src: "../fonts/anek-latin.woff2",
  variable: "--latin",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});
const deva = localFont({ src: "../fonts/anek-devanagari.woff2", variable: "--deva", weight: "600", preload: false });
const beng = localFont({ src: "../fonts/anek-bangla.woff2", variable: "--beng", weight: "600", preload: false });
const taml = localFont({ src: "../fonts/anek-tamil.woff2", variable: "--taml", weight: "600", preload: false });
const telu = localFont({ src: "../fonts/anek-telugu.woff2", variable: "--telu", weight: "600", preload: false });
const knda = localFont({ src: "../fonts/anek-kannada.woff2", variable: "--knda", weight: "600", preload: false });
const mlym = localFont({ src: "../fonts/anek-malayalam.woff2", variable: "--mlym", weight: "600", preload: false });
const gujr = localFont({ src: "../fonts/anek-gujarati.woff2", variable: "--gujr", weight: "600", preload: false });
const guru = localFont({ src: "../fonts/anek-gurmukhi.woff2", variable: "--guru", weight: "600", preload: false });
const orya = localFont({ src: "../fonts/anek-odia.woff2", variable: "--orya", weight: "600", preload: false });

export const fonts = [latin, deva, beng, taml, telu, knda, mlym, gujr, guru, orya].map((f) => f.variable).join(" ");
