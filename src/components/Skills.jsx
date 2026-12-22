import { HiAcademicCap, HiBadgeCheck } from "react-icons/hi";
import Section from "./Section";
import { skills, certifications, education } from "../data";

const Skills = () => (
  <Section id="skills" eyebrow="03 / skills & education" title="Toolbox">
    <div className="grid gap-6 md:grid-cols-2">
      {skills.map((s) => (
        <div key={s.group} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-mono text-sm text-slate-400">{s.group}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.items.map((i) => (
              <span key={i} className="rounded-md border border-white/10 bg-slate-900 px-2.5 py-1 text-sm text-slate-200">
                {i}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex items-center gap-2 text-teal-300">
          <HiAcademicCap className="text-xl" />
          <h3 className="font-semibold text-white">{education.school}</h3>
        </div>
        <p className="mt-2 text-slate-300">
          {education.degree} <span className="text-slate-500">· {education.dates}</span>
        </p>
        <p className="text-sm text-slate-400">{education.detail}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-500">{education.coursework.join(" · ")}</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h3 className="font-semibold text-white">Certifications</h3>
        <ul className="mt-4 space-y-3">
          {certifications.map((c) => (
            <li key={c} className="flex items-center gap-2 text-slate-300">
              <HiBadgeCheck className="text-lg text-teal-400" /> {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Skills;
