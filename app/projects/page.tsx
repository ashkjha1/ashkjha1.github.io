import type { Metadata } from "next";
import Forward from "../components/Forward";

export const metadata: Metadata = { title: "Projects", robots: { index: false }, alternates: { canonical: "/" } };

export default function ProjectsPage() {
  return <Forward to="/#projects" name="Projects" />;
}
