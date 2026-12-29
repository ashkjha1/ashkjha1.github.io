import { Permanent_Marker, Yuji_Syuku, Zen_Kaku_Gothic_New } from "next/font/google";

export const marker = Permanent_Marker({ variable: "--font-marker", weight: "400", subsets: ["latin"] });
// preload: false - the Japanese fonts come in ~120 slices each; the browser fetches only those it needs.
export const kanji = Yuji_Syuku({ variable: "--font-kanji", weight: "400", subsets: ["latin"], preload: false });
export const gothic = Zen_Kaku_Gothic_New({ variable: "--font-gothic", weight: ["400", "700"], subsets: ["latin"], preload: false });
