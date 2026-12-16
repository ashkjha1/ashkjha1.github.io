"use client";

import { useState, type CSSProperties } from "react";
import {
  Binary, Bot, Boxes, Brain, ChartColumn, ChartLine, Cloud, Code, Cpu, Database, FileSearch, Gauge,
  Image as ImageIcon, ListChecks, MessageSquareText, Monitor, RefreshCw, Repeat, Search, Server,
  Sparkles, TestTube, Workflow, type LucideIcon,
} from "lucide-react";
import {
  siApacheairflow, siApachehadoop, siApachekafka, siApachespark, siDocker, siFastapi, siFlask, siGit,
  siGooglecloud, siHtml5, siHuggingface, siJavascript, siJira, siLangchain, siLooker, siMeta, siMistralai,
  siMongodb, siMysql, siNodedotjs, siPandas, siPostgresql, siPython, siQwen, siScikitlearn, siScipy,
  siSelenium, siVllm, type SimpleIcon,
} from "simple-icons";
import { skills } from "../data";

const logos: Record<string, SimpleIcon> = {
  vLLM: siVllm, "Hugging Face Diffusers": siHuggingface, Qwen: siQwen, Llama: siMeta, Mistral: siMistralai,
  LangChain: siLangchain, Python: siPython, JavaScript: siJavascript, "Node.js": siNodedotjs, HTML: siHtml5,
  FastAPI: siFastapi, Flask: siFlask, Pandas: siPandas, SciPy: siScipy, "Scikit-Learn": siScikitlearn,
  Selenium: siSelenium, GCP: siGooglecloud, Docker: siDocker, Git: siGit, Jira: siJira, MySQL: siMysql,
  PostgreSQL: siPostgresql, MongoDB: siMongodb, Hadoop: siApachehadoop, PySpark: siApachespark,
  Kafka: siApachekafka, Airflow: siApacheairflow, Looker: siLooker,
};

// For skills with no logo (or no logo available in Simple Icons).
const lineIcons: Record<string, LucideIcon> = {
  Flux: ImageIcon, ComfyUI: Workflow, LlamaIndex: FileSearch, RAGAS: Gauge,
  "Vertex AI Vector Search": Search, "Prompt Engineering": MessageSquareText, "Agentic Workflows": Bot,
  SQL: Database, SAS: ChartLine, Matplotlib: ChartLine, "Compute Engine GPU": Cpu, "Cloud Run": Server,
  "Vertex AI": Sparkles, AWS: Cloud, "Power BI": ChartColumn, RAG: FileSearch, LLMOps: RefreshCw,
  ETL: Repeat, SDLC: RefreshCw, STLC: TestTube, Agile: ListChecks, OOP: Boxes,
  "Data Structures and Algorithms": Binary, "Machine Learning": Brain, "IBM Mainframe": Server, BlueZone: Monitor,
};

function SkillIcon({ name }: { name: string }) {
  const logo = logos[name];
  if (logo)
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 fill-current">
        <path d={logo.path} />
      </svg>
    );
  const Icon = lineIcons[name] ?? Code;
  return <Icon aria-hidden="true" className="size-8" strokeWidth={1.6} />;
}

export default function SkillsExplorer() {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const groups = skills
    .filter((g) => !category || g.title === category)
    .map((g) => ({ ...g, items: g.items.filter((i) => !q || i.toLowerCase().includes(q)) }))
    .filter((g) => g.items.length > 0);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  const chip = (label: string, value: string | null) => (
    <button
      key={label}
      type="button"
      aria-pressed={category === value}
      onClick={() => setCategory(value)}
      className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition motion-safe:active:scale-95 ${category === value ? "border-transparent bg-btn text-on" : "border-ln bg-s1 hover:text-ac"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col gap-6">
      <label className="flex min-h-12 items-center gap-3 rounded-full border border-ln bg-s1 px-5 focus-within:border-ac">
        <Search aria-hidden="true" size={19} className="text-mu" />
        <span className="sr-only">Search skills</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills..."
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-mu"
        />
      </label>
      <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {chip("All", null)}
        {skills.map((g) => chip(g.short, g.title))}
      </div>
      <p role="status" className="sr-only">{count} skills shown</p>
      {groups.map((g) => (
        <section key={g.title} className="flex flex-col gap-4">
          <h2 className="flex items-baseline gap-3 font-display text-xl font-semibold">
            {g.title}
            <span className="font-mono text-xs font-normal text-mu">{g.items.length}</span>
          </h2>
          <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:gap-3 lg:grid-cols-6">
            {g.items.map((name) => (
              <li
                key={name}
                style={{ "--brand": logos[name] ? `#${logos[name].hex}` : "var(--ac)" } as CSSProperties}
                className="tile-in group flex min-h-28 min-w-0 flex-col items-center justify-center gap-3 rounded-[20px] border border-transparent bg-s1 px-2 py-4 text-center transition duration-300 hover:border-[color-mix(in_srgb,var(--brand)_55%,transparent)] hover:bg-s2 active:border-[color-mix(in_srgb,var(--brand)_55%,transparent)] active:bg-s2 motion-safe:hover:-translate-y-[3px] motion-safe:active:scale-95"
              >
                <span className="text-mu transition duration-300 group-hover:text-[color-mix(in_srgb,var(--brand)_70%,var(--tx))] group-active:text-[color-mix(in_srgb,var(--brand)_70%,var(--tx))] motion-safe:group-hover:scale-110">
                  <SkillIcon name={name} />
                </span>
                <span className="w-full text-xs font-medium leading-snug [overflow-wrap:anywhere] md:text-[13px]">{name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {count === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-s1 p-10 text-center text-mu">
          <p>No skills match &ldquo;{query}&rdquo;{category ? " in this category" : ""}.</p>
          <button type="button" onClick={() => { setQuery(""); setCategory(null); }} className="min-h-11 cursor-pointer rounded-full border border-ln px-5 text-sm font-medium text-tx">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
