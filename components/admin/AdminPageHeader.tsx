type AdminPageHeaderProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function AdminPageHeader({
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="font-serif text-2xl text-brand-text">{title}</h2>
        {description && (
          <p className="mt-1 font-sans text-sm text-brand-text-muted">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
