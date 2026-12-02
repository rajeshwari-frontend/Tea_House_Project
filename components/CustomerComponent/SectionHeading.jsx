export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-tea-orange">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl font-medium tracking-tight text-tea-cream sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-tea-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
