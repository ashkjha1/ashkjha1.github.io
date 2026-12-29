import type { Metadata } from "next";
import Forward from "../components/Forward";

export const metadata: Metadata = { title: "About", robots: { index: false }, alternates: { canonical: "/" } };

export default function AboutPage() {
  return <Forward to="/#about" name="About" />;
}
