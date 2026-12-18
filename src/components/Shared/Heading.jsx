const Heading = ({ title, subtitle }) => {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
        {subtitle}
      </p>
      <h2 className="text-2xl font-bold text-[var(--color-text)] md:text-4xl">{title}</h2>
    </header>
  );
};

export default Heading;
