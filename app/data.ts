// All portfolio content. Source: resume dated 4 Oct 2026.
export const email = "ashkjha1@gmail.com";
export const resumeHref = "/Ashish_Kumar_Jha_AI_Engg_Resume.pdf";

export const links = [
  { label: "GitHub", href: "https://github.com/ashkjha1" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ashkjha1/" },
  { label: "X", href: "https://x.com/ash0x08" },
];

export const profile = [
  ["role", "Senior Analyst (AI & Data Solutions Engineer)"],
  ["company", "Concentrix"],
  ["based_in", "New Delhi, India (IST)"],
  ["relocation", "Within India: yes\nAbroad: yes, with visa sponsorship"],
  ["remote", "Open, including international teams"],
  ["stack", "Python · FastAPI · vLLM · LangChain · GCP"],
];

export const impact = [
  { value: "~70%", title: "Faster reviews", detail: "AI review tool took turnaround from about 2 min to 30–40 s." },
  { value: "20%", title: "Less manual intervention", detail: "Production agentic AI apps and grounded RAG systems." },
  { value: "30%", title: "Faster research and analysis", detail: "Looker and Power BI dashboards." },
  { value: "25%", title: "Higher client satisfaction", detail: "System configuration, architecture building and enhancements." },
];

export const projects = [
  {
    title: "Agentic RAG System",
    badge: null,
    summary: "A grounded retrieval pipeline with multi-agent workflows for data synthesis and report generation.",
    points: [
      "Reduced hallucinations by 30% with semantic chunking and query transformation",
      "Saved stakeholders over 15 hours of manual research per week",
      "Evaluation layer built on RAGAS to monitor response relevancy",
      "Async Node.js gateway handling rate limits and token usage",
    ],
    stack: "Python · LangChain · LlamaIndex · Node.js · Vertex AI Vector Search · GCP · FastAPI",
    flow: ["Frontend request", "Node.js API gateway", "LangChain agents", "LlamaIndex + Vertex AI Vector Search", "Grounded answer · RAGAS evaluation"],
  },
  {
    title: "AI Retouch for jewelry",
    badge: "Personal project",
    summary: "An image pipeline that replaces manual touch-up of jewelry photos with repeatable, batch-driven generation.",
    points: [
      "ComfyUI pipeline using Flux and Qwen-Image",
      "Bulk batches on a dedicated NVIDIA L4, kept separate from text-model inference",
      "Exposed only through Cloud Run over Serverless VPC Access, protected by IAP",
      "All components containerized with Docker",
    ],
    stack: "Python · ComfyUI · Flux · Qwen-Image · GCP Compute Engine · Cloud Run · IAP · Docker",
    flow: ["IAP-protected access", "Cloud Run", "Serverless VPC Access", "Compute Engine · NVIDIA L4", "ComfyUI · Flux + Qwen-Image"],
  },
];

export const experience = [
  {
    dates: "Sep 2024 – Present",
    company: "Concentrix",
    location: "Gurugram, India",
    role: "Senior Analyst (AI & Data Solutions Engineer)",
    points: [
      "Own AI initiatives from feasibility through production deployment, including stakeholder alignment and change management for enterprise clients",
      "Built an AI review tool that cut average turnaround from about 2 minutes to 30–40 seconds",
      "Deployed and operated Qwen, Llama and Mistral on vLLM, plus Flux and ComfyUI pipelines, on GPU-backed GCP with Docker",
      "Launched production agentic AI and RAG applications, reducing manual intervention by 20%",
      "Delivered Looker and Power BI dashboards and Node.js integrations between AI modules and legacy software",
    ],
  },
  {
    dates: "Sep 2021 – Jun 2024",
    company: "Wipro",
    location: "Gurugram, India",
    role: "Analyst",
    points: [
      "Built SAS ETL into DB2 on IBM Mainframe, including JCL jobs for ingestion, modeling and transformation",
      "Tested web apps and internal tools with automation including a Python (Selenium) tool, increasing efficiency by 30%",
      "Configured and customized the system and built its architecture, improving client satisfaction scores by 25% and reducing support inquiries by 30%",
      "Worked with cross-functional teams in Jira agile, contributing to a 20% reduction in system downtime",
    ],
  },
];

export const skills = [
  { title: "GenAI / LLM", short: "GenAI", items: ["vLLM", "Hugging Face Diffusers", "Qwen", "Llama", "Mistral", "Flux", "ComfyUI", "LangChain", "LlamaIndex", "RAGAS", "Vertex AI Vector Search", "Prompt Engineering", "Agentic Workflows"] },
  { title: "Languages", short: "Languages", items: ["Python", "SQL", "JavaScript", "Node.js", "SAS", "HTML"] },
  { title: "Frameworks and libraries", short: "Frameworks", items: ["FastAPI", "Flask", "Pandas", "Matplotlib", "SciPy", "Scikit-Learn", "Selenium"] },
  { title: "Cloud and DevOps", short: "Cloud", items: ["GCP", "Compute Engine GPU", "Cloud Run", "Vertex AI", "AWS", "Docker", "Git", "Jira"] },
  { title: "Databases and data", short: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Hadoop", "PySpark", "Kafka", "Airflow", "Looker", "Power BI"] },
  { title: "Concepts and tools", short: "Concepts", items: ["RAG", "LLMOps", "ETL", "SDLC", "STLC", "Agile", "OOP", "Data Structures and Algorithms", "Machine Learning", "IBM Mainframe", "BlueZone"] },
];

export const certifications = [
  ["GenAI for Everyone", "DeepLearning.AI, Coursera"],
  ["Apache Kafka Essential Training", "LinkedIn Learning"],
  ["Data Science Master", "PW"],
  ["Google Data Analytics", "Google, Coursera"],
  ["Introduction / Advanced SQL", "upGrad"],
  ["Design and Verification using Verilog (Intern)", "Entuple Technologies Pvt Ltd"],
];

export const education = {
  dates: "2017 – 2021",
  name: "B.Tech, Electronics & Communication",
  role: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
  points: ["CGPA 8.14.", "Interned in design and verification using Verilog at Entuple Technologies."],
};
