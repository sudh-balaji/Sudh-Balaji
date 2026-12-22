import { IoLogoGithub, IoLogoLinkedin, IoMail } from "react-icons/io5";
import { HiArrowRight, HiLocationMarker } from "react-icons/hi";
import resume from "../assets/Resume.pdf";
import me from "../assets/Me.jpg";
import { profile } from "../data";

export const SocialLinks = ({ className = "" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    {[
      { href: profile.github, label: "GitHub", Icon: IoLogoGithub },
      { href: profile.linkedin, label: "LinkedIn", Icon: IoLogoLinkedin },
      { href: `mailto:${profile.email}`, label: "Email", Icon: IoMail },
    ].map(({ href, label, Icon }) => (
      <a
        key={label}
        href={href}
        target={href.startsWith("mailto") ? undefined : "_blank"}
        rel="noopener noreferrer"
        aria-label={label}
        className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-lg text-slate-300 transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:text-teal-300"
      >
        <Icon />
      </a>
    ))}
  </div>
);

const Hero = () => (
  <section id="top" className="grid items-center gap-12 pb-16 pt-32 md:grid-cols-[1.4fr_1fr] md:pt-40">
    <div className="order-2 md:order-1">
      <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
        Open to software engineering roles
      </span>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        Hi, I&apos;m {profile.shortName.split(" ")[0]}.
        <span className="mt-2 block bg-gradient-to-r from-teal-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
          {profile.role}
        </span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">{profile.summary}</p>
      <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-500">
        <HiLocationMarker /> {profile.location}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-teal-300"
        >
          View Resume
          <HiArrowRight className="transition group-hover:translate-x-0.5" />
        </a>
        <SocialLinks />
      </div>
    </div>

    <div className="order-1 flex justify-center md:order-2 md:justify-end">
      <div className="relative">
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-teal-400/40 via-sky-500/20 to-indigo-500/40 blur-2xl" />
        <img
          src={me}
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={1000}
          className="relative aspect-[4/5] w-60 rounded-3xl border border-white/10 object-cover object-top shadow-2xl sm:w-72"
        />
      </div>
    </div>
  </section>
);

export default Hero;
