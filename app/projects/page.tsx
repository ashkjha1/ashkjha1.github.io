import type { Metadata } from "next";
import { projects } from "../data";
import MobileDisclosure from "../components/MobileDisclosure";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="flex flex-col gap-7">
      <h1 className="font-display text-[34px] font-semibold leading-tight">Featured projects</h1>
      {projects.map((p) => (
        <article key={p.title} className="flex flex-wrap gap-8 rounded-[28px] bg-s1 p-6 md:p-10">
          <div className="flex min-w-0 flex-[1_1_min(340px,100%)] flex-col gap-4">
            {p.badge && <div className="self-start rounded-full bg-s2 px-3 py-1 text-xs font-semibold">{p.badge}</div>}
            <h2 className="font-display text-[28px] font-semibold leading-tight">{p.title}</h2>
            <p className="text-mu">{p.summary}</p>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px]">
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <div className="font-mono text-xs text-ac">{p.stack}</div>
          </div>
          <div className="flex min-w-0 flex-[1_1_min(300px,100%)] flex-col justify-center gap-3">
          <MobileDisclosure show="View architecture" hide="Hide architecture">
          <ol aria-label={`${p.title} architecture`} className="flex flex-col rounded-[20px] border border-ln bg-bg p-4 text-center font-mono text-[13px] md:p-6">
            {p.flow.map((step, i) => (
              <li key={step}>
                {i > 0 && <div aria-hidden="true" className="py-2 text-ac">↓</div>}
                <div className={`rounded-xl p-3 ${i === p.flow.length - 1 ? "bg-btn text-on" : "bg-s2"}`}>{step}</div>
              </li>
            ))}
          </ol>
          </MobileDisclosure>
          </div>
        </article>
      ))}
    </section>
  );
}
