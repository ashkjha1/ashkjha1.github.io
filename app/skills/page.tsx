import type { Metadata } from "next";
import Forward from "../components/Forward";

export const metadata: Metadata = { title: "Skills", robots: { index: false }, alternates: { canonical: "/" } };

export default function SkillsPage() {
  return <Forward to="/#skills" name="Skills" />;
}
