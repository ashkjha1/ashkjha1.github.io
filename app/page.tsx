import { Brush, Scene } from "./components/ink/Brush";
import CareerPath from "./components/ink/CareerPath";
import InkHero from "./components/ink/InkHero";
import InkImage from "./components/ink/InkImage";
import InkSkills from "./components/ink/InkSkills";
import ProjectSteps from "./components/ink/ProjectSteps";
import type { Metadata } from "next";
import { email, impact, links, projects, resumeHref } from "./data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this page is about.
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Ashish Kumar Jha",
    url: "https://ashkjha1.github.io/",
    image: "https://ashkjha1.github.io/opengraph-image.jpg",
    jobTitle: "AI & Data Solutions Engineer",
    worksFor: { "@type": "Organization", name: "Concentrix" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Dr. A.P.J. Abdul Kalam Technical University" },
    address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
    knowsAbout: ["Generative AI", "Agentic AI", "Retrieval-Augmented Generation"],
    sameAs: links.map((l) => l.href),
  },
};

// Clickable walkthroughs, in the same order as the projects in data.ts.
const steps = [
  [
    ["Request", "A request arrives from the frontend."],
    ["API gateway", "An async Node.js gateway handles rate limits and token usage."],
    ["Agents", "LangChain agents split the work between them."],
    ["Retrieval", "LlamaIndex and Vertex AI Vector Search. Semantic chunking and query transformation reduced hallucinations by 30%."],
    ["Answer", "A grounded answer, with relevancy monitored by RAGAS. Saves stakeholders over 15 hours of research a week."],
  ],
  [
    ["Sign in", "Access is protected by Identity-Aware Proxy."],
    ["Cloud Run", "Cloud Run is the only public entry."],
    ["Private network", "Traffic reaches the GPU machine over Serverless VPC Access."],
    ["GPU", "Bulk batches run on a dedicated NVIDIA L4, apart from text-model inference."],
    ["Images", "ComfyUI with Flux and Qwen-Image produces the retouched photos."],
  ],
] as const;

const button = "flex min-h-12 items-center border-2 px-4 text-base font-bold";

export default function Home() {
  return (
    <div className="ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <InkHero>
        <p className="flex items-center gap-2.5 text-[0.9375rem] font-bold">
          <span aria-hidden="true" className="size-2 rounded-full bg-[var(--ink-red)]" />
          Open to new roles · India, remote or abroad
        </p>
        <h1 className="ink-brush ink-name">
          Ashish
          <br />
          Kumar Jha
        </h1>
        <Brush width={340} />
        <p className="ink-brush text-3xl">
          Focus. Build. <span className="text-[var(--ink-red)]">Elevate.</span>
        </p>
        <div className="flex items-center gap-4">
          <span aria-hidden="true" lang="ja" className="ink-mark whitespace-nowrap !text-[3.5rem]">改善</span>
          <p className="border-l-[3px] border-[var(--ink)] pl-4 leading-snug">
            <strong className="ink-brush block text-[1.625rem] font-normal">Kaizen</strong>
            A little better, every day.
          </p>
        </div>
        <p className="text-2xl font-bold leading-snug">AI &amp; Data Solutions Engineer at Concentrix</p>
        <p className="max-w-[46ch] text-[var(--ink-soft)]">
          I build agentic AI and RAG systems, run open models on GPUs, and take them from a feasibility check to production.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a href="#projects" className={`${button} border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]`}>See my work</a>
          <a href={resumeHref} download className={`${button} border-[var(--ink-red)] text-[var(--ink-red)]`}>Download resume</a>
          <a href="#contact" className={`${button} border-[var(--ink)]`}>Get in touch</a>
        </div>
      </InkHero>

      <section aria-label="Impact at work" className="ink-band">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-8 px-[5%] py-11">
          {impact.map((m) => (
            <div key={m.title}>
              <div className="ink-brush text-5xl text-[#ff7a68]">{m.value}</div>
              <div className="font-bold">{m.title}</div>
              <div className="text-[0.9375rem] text-[#c9c7d0]">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" aria-label="Career path">
        <Scene image="path" mark="道" title="The path so far" line="AI systems today, with data and electronics before that." />
        <div className="ink-body ink-two">
          <CareerPath />
        </div>
      </section>

      <section id="projects" aria-label="Projects">
        <Scene image="work" mark="作" title="Things I built" line="Tap the steps to see how each one works." />
        <div className="ink-body ink-two">
          {projects.map((p, i) => (
            <article key={p.title} className="flex flex-col gap-4 border-t-4 border-[var(--ink)] pt-5">
              <h3 className="ink-brush text-[1.75rem] leading-tight">{p.title}</h3>
              <p>{p.summary}</p>
              <ProjectSteps steps={steps[i]} />
              <details>
                <summary className="ink-more">More about this project</summary>
                <ul className="flex list-disc flex-col gap-2 pl-5 pt-3">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </details>
              <p className="text-[0.9375rem] text-[var(--ink-soft)]">{p.stack}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" aria-label="Skills">
        <Scene image="skills" mark="技" title="What I work with" line="Pick a group to see the tools." />
        <div className="ink-body flex flex-col gap-8">
          <InkSkills />
        </div>
      </section>

      <section id="contact" aria-label="Contact" className="ink-finale">
        <InkImage name="talk" className="ink-bg" />
        <div className="ink-over w-full !py-[72px]">
          <div className="ink-rise flex max-w-[32.5rem] flex-col items-start gap-5">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" lang="ja" className="ink-mark">話</span>
              <h2 className="ink-brush text-[2.5rem]">Let&apos;s talk</h2>
            </div>
            <p>Based in New Delhi. Open to remote and international teams, to relocation within India, and abroad with visa sponsorship.</p>
            <a href={`mailto:${email}`} className="break-all text-[1.75rem] font-bold underline">{email}</a>
            <div className="flex flex-wrap gap-6">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center underline">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
