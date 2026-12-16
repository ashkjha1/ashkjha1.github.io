import Link from "next/link";
import { email, impact, links, profile, resumeHref } from "./data";

export default function Home() {
  return (
    <>
      <section className="flex flex-wrap items-center gap-12 md:pt-4">
        <div className="flex min-w-0 flex-[999_1_min(520px,100%)] flex-col gap-7">
          <div className="flex items-center gap-2.5 self-start rounded-full border border-ln bg-s1 px-4 py-1.5 text-[13px] font-medium">
            <span className="size-2 shrink-0 rounded-full bg-live" />
            Open to new roles · India, remote or abroad
          </div>
          <h1 className="font-display text-[clamp(38px,6.4vw,72px)] font-semibold leading-[1.02] tracking-tight">
            AI Engineer shipping <span className="text-ac">GenAI and agents</span> to production.
          </h1>
          <p className="max-w-[600px] text-lg text-mu">
            I&apos;m Ashish Kumar Jha. 5+ years across data engineering, automation and AI. I take systems from
            feasibility to deployment: self-hosted LLMs, RAG, agentic workflows and image-generation pipelines on GCP.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/projects" className="flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-btn px-6 font-semibold text-on transition motion-safe:active:scale-[0.98]">
              See my work <span aria-hidden="true">→</span>
            </Link>
            <a href={resumeHref} download className="flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-ln bg-s1 px-6 font-semibold transition hover:text-ac motion-safe:active:scale-[0.98]">
              <span aria-hidden="true">↓</span> Download resume
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-mu">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-ac">
                {l.label}
              </a>
            ))}
            <a href={`mailto:${email}`} className="flex min-h-11 items-center hover:text-ac">{email}</a>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_min(320px,100%)] flex-col gap-[18px] rounded-3xl border border-ln bg-s1 p-6 font-mono text-[13px]">
          <div className="flex justify-between text-mu">
            <span>profile.yaml</span>
            <span className="text-ac">current</span>
          </div>
          <dl className="flex flex-col gap-3.5">
            {profile.map(([k, v]) => (
              <div key={k}>
                <dt className="text-mu">{k}</dt>
                <dd className="whitespace-pre-line">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="impact" className="flex flex-col gap-7">
        <h2 id="impact" className="font-display text-[34px] font-semibold leading-tight">Impact at work</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {impact.map((s) => (
            <div key={s.title} className="min-w-0 rounded-[20px] bg-s1 p-4 transition duration-300 hover:bg-s2 active:bg-s2 motion-safe:hover:-translate-y-[3px] motion-safe:active:scale-[0.98] sm:p-6">
              <div className="font-display text-4xl font-semibold text-ac sm:text-5xl">{s.value}</div>
              <div className="mt-2.5 font-semibold">{s.title}</div>
              <div className="text-sm text-mu">{s.detail}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
