import type { Metadata } from "next";
import Forward from "../components/Forward";

export const metadata: Metadata = { title: "Contact", robots: { index: false }, alternates: { canonical: "/" } };

export default function ContactPage() {
  return <Forward to="/#contact" name="Contact" />;
}
