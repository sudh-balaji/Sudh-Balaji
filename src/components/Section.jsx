const Section = ({ id, eyebrow, title, children }) => (
  <section id={id} className="scroll-mt-24 py-20">
    <p className="font-mono text-sm text-teal-400">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
    <div className="mt-10">{children}</div>
  </section>
);

export default Section;
