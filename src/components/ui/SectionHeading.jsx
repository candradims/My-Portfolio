export function SectionHeading({ title, description, id }) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-[60ch] dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
