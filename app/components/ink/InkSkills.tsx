"use client";

import { useState } from "react";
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
import { skills } from "../../data";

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

export default function InkSkills() {
  const [group, setGroup] = useState(0);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {skills.map((s, i) => (
          <button key={s.short} type="button" onClick={() => setGroup(i)} aria-pressed={i === group} className="ink-chip">
            {s.short}
          </button>
        ))}
      </div>
      <ul aria-live="polite" className="grid min-h-[110px] grid-cols-3 content-start gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-6">
        {skills[group].items.map((name) => (
          <li key={name} className="group flex min-w-0 flex-col items-center gap-2.5 text-center">
            <span className="ink-icon">
              <SkillIcon name={name} />
            </span>
            <span className="ink-brush w-full text-base leading-snug [overflow-wrap:anywhere]">{name}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
