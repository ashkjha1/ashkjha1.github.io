import type { Metadata } from "next";
import { certifications, experience } from "../data";
import MobileDisclosure from "../components/MobileDisclosure";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="flex flex-col gap-7">
        <h1 className="font-display text-[34px] font-semibold leading-tight">Experience</h1>
        <div className="flex flex-col gap-7 max-md:ml-1.5 max-md:border-l max-md:border-ln max-md:pl-5">
        {experience.map((job) => (
          <div key={job.company} className="relative flex flex-wrap gap-x-10 gap-y-3 rounded-3xl bg-s1 p-5 md:p-7">
            <span aria-hidden="true" className="absolute -left-[27px] top-7 size-3 rounded-full bg-ac md:hidden" />
            <div className="flex flex-[1_1_220px] flex-col gap-1">
              <div className="font-mono text-[13px] text-ac">{job.dates}</div>
              <div className="font-semibold">{job.company}</div>
              <div className="text-sm text-mu">{job.location}</div>
            </div>
            <div className="min-w-0 flex-[999_1_min(460px,100%)]">
              <h2 className="mb-3 font-display text-[22px] font-semibold leading-snug">{job.role}</h2>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] text-mu">
                {job.points.slice(0, 2).map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="mt-2 flex flex-col gap-3">
                <MobileDisclosure show="Show more" hide="Show less">
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] text-mu">
                    {job.points.slice(2).map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </MobileDisclosure>
              </div>
            </div>
          </div>
        ))}
        </div>
      </section>
      <section aria-labelledby="edu" className="flex flex-col gap-7">
        <h2 id="edu" className="font-display text-[34px] font-semibold leading-tight">Education and certifications</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-3xl bg-s1 p-7">
            <div className="font-mono text-[13px] text-ac">2017 – 2021</div>
            <h3 className="font-display text-[22px] font-semibold leading-snug">B.Tech, Electronics and Communications</h3>
            <div className="text-mu">Dr. A. P. J. Abdul Kalam Technical University</div>
            <div className="text-mu">CGPA 8.14 / 10.0</div>
          </div>
          <ul className="flex flex-col gap-3.5 rounded-3xl bg-s1 p-7 text-[15px]">
            {certifications.map(([name, by]) => (
              <li key={name}>
                <strong className="font-semibold">{name}</strong> <span className="text-mu">· {by}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
