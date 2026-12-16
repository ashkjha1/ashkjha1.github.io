import type { Metadata } from "next";
import { email, links } from "../data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const linkedin = links.find((l) => l.label === "LinkedIn")!.href;
  return (
    <section className="flex flex-col items-start gap-6 rounded-[32px] bg-btn p-8 text-on md:p-[72px]">
      <h1 className="max-w-[720px] font-display text-[clamp(32px,4.6vw,52px)] font-semibold leading-[1.08]">
        Hiring for an AI Engineer? Let&apos;s talk.
      </h1>
      <p className="max-w-[620px] text-[17px]">
        Based in New Delhi. Open to remote roles, relocation within India, and relocation abroad with visa sponsorship
        from the employer.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${email}`} className="flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-[#2a1065]">
          Email me
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center rounded-full border border-white px-6 font-semibold">
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
