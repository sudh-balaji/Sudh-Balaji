import Section from "./Section";
import { experience } from "../data";

const Experience = () => (
  <Section id="experience" eyebrow="01 / experience" title="Where I've worked">
    <ol className="relative space-y-10 border-l border-white/10 pl-8">
      {experience.map((job) => (
        <li key={`${job.company}-${job.title}`} className="relative">
          <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-teal-400 bg-slate-950" />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold text-white">
              {job.title} <span className="text-teal-300">· {job.company}</span>
            </h3>
            <span className="shrink-0 font-mono text-xs text-slate-500">{job.dates}</span>
          </div>
          <p className="text-sm text-slate-500">{job.location}</p>
          <ul className="mt-3 space-y-2">
            {job.points.map((p) => (
              <li key={p} className="flex gap-3 text-slate-400">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                <span className="leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
