import { IoLogoGithub } from "react-icons/io5";
import { HiArrowUpRight } from "react-icons/hi2";
import Section from "./Section";
import { projects, moreProjects } from "../data";

const LinkPill = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition hover:border-teal-400/50 hover:text-teal-300"
  >
    {children}
  </a>
);

const ProjectCard = ({ project }) => (
  <article
    className={`group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/[0.05] ${
      project.featured ? "lg:col-span-2" : ""
    }`}
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="text-sm text-teal-300">{project.subtitle}</p>
      </div>
      {project.featured && (
        <span className="rounded-full bg-teal-400/10 px-2.5 py-0.5 text-xs font-medium text-teal-300">Featured</span>
      )}
    </div>
    <ul className="mt-4 flex-1 space-y-2">
      {project.points.map((p) => (
        <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-400">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
          {p}
        </li>
      ))}
    </ul>
    <div className="mt-5 flex flex-wrap gap-2">
      {project.stack.map((s) => (
        <span key={s} className="rounded-md bg-slate-800/80 px-2 py-1 font-mono text-xs text-slate-300">
          {s}
        </span>
      ))}
    </div>
    {(project.github || project.live) && (
      <div className="mt-5 flex gap-3">
        {project.github && (
          <LinkPill href={project.github}>
            <IoLogoGithub /> Code
          </LinkPill>
        )}
        {project.live && (
          <LinkPill href={project.live}>
            <HiArrowUpRight /> Live
          </LinkPill>
        )}
      </div>
    )}
  </article>
);

const Projects = () => (
  <Section id="projects" eyebrow="02 / projects" title="Things I've built">
    <div className="grid gap-6 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={p.title} project={p} />
      ))}
    </div>
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <span className="text-sm text-slate-500">More on GitHub:</span>
      {moreProjects.map((p) => (
        <LinkPill key={p.title} href={p.github}>
          {p.title} <HiArrowUpRight className="text-xs" />
        </LinkPill>
      ))}
    </div>
  </Section>
);

export default Projects;
