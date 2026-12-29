import { Permanent_Marker, Yuji_Syuku, Zen_Kaku_Gothic_New } from "next/font/google";

export const marker = Permanent_Marker({ variable: "--font-marker", weight: "400", subsets: ["latin"] });
export const kanji = Yuji_Syuku({ variable: "--font-kanji", weight: "400", subsets: ["latin"] });
export const gothic = Zen_Kaku_Gothic_New({ variable: "--font-gothic", weight: ["400", "700"], subsets: ["latin"] });
