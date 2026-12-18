import Link from "@/components/site-link";
import { breadcrumbSchema, type Crumb } from "@/lib/structured-data";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <JsonLd data={breadcrumbSchema(items)} />
      <ol className="flex flex-wrap gap-2">
        {items.map(({ name, path }, index) => (
          <li key={path} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1
              ? <span aria-current="page">{name}</span>
              : <Link href={path}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
