import type { Metadata } from "next";
import { skills } from "../data";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <section className="flex flex-col gap-7">
      <h1 className="font-display text-[34px] font-semibold leading-tight">Skills</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <div key={s.title} className={`rounded-3xl p-6 transition duration-300 motion-safe:hover:-translate-y-[3px] ${i === 0 ? "bg-btn text-on" : "bg-s1 hover:bg-s2"}`}>
            <h2 className="mb-2.5 font-display text-xl font-semibold">{s.title}</h2>
            <p className={`text-[15px] ${i === 0 ? "" : "text-mu"}`}>{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
