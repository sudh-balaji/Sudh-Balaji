import Section from "./Section";
import { SocialLinks } from "./Hero";
import { profile } from "../data";

const Contact = () => (
  <Section id="contact" eyebrow="04 / contact" title="Let's talk">
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-teal-400/10 via-transparent to-indigo-500/10 p-8 sm:p-12">
      <p className="max-w-xl text-lg text-slate-300">
        I&apos;m looking for software engineering roles: backend, full-stack, or wherever I can ship. If you&apos;re hiring or just want to chat about
        APIs, data pipelines, or cloud infrastructure, my inbox is open.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg bg-teal-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-teal-300"
        >
          Say hello
        </a>
        <SocialLinks />
      </div>
    </div>
  </Section>
);

export default Contact;
