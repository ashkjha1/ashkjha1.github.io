import type { Metadata } from "next";
import SkillsExplorer from "../components/SkillsExplorer";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <section className="flex flex-col gap-7">
      <h1 className="font-display text-[34px] font-semibold leading-tight">Skills</h1>
      <SkillsExplorer />
    </section>
  );
}
