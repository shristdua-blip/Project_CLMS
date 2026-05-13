import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHeader({
  title,
  description,
  crumbs,
  actions
}: {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 animate-fade-in">
      {crumbs && <Breadcrumbs items={crumbs} />}
      <div className="mt-2 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-1 max-w-3xl text-sm text-ink-muted">{description}</p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
