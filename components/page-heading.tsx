export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.7px] text-[#84877d]">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[29px] font-medium leading-tight tracking-[-1.2px] text-[#292c27] sm:text-[34px]">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-[13px] leading-6 text-[#777a71]">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
