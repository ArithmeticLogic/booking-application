import ResourceCard from "../_components/resource-card";
import { getTypes } from "@/lib/data";
import { getResources } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";

export const metadata = {
  title: "Resources",
};

const filterLink = "capitalize underline aria-[current=page]:font-bold";
const sizes = [5, 10, 25];

// Every link carries both filters, so choosing one keeps the other.
function hrefFor(type?: string, min?: number) {
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (min) params.set("min", String(min));
  return `/resources?${params}`;
}

export default async function ResourcesPage({
  searchParams,
}: PageProps<"/resources">) {
  const query = await searchParams;

  const types = await getTypes();
  const type = types.find((t) => t === query.type);
  if (query.type !== undefined && !type) notFound();

  const min = query.min === undefined ? undefined : Number(query.min);
  if (min !== undefined && (!Number.isInteger(min) || min < 1)) notFound(); // Cannot be below 1 or decimal. Empty defaults to 0.

  const resources = await getResources(type, min);

  return (
    <>
      <nav aria-label="Filter by type">
        <Link
          href="/resources"
          className={filterLink}
          aria-current={type ? undefined : "page"}
        >
          All
        </Link>
        {types.map((t) => (
          <Link
            key={t}
            href={`/resources?type=${t}`}
            aria-current={t === type ? "page" : undefined}
            className={filterLink}
          >
            {t}
          </Link>
        ))}
      </nav>

      <nav aria-label="Filter by size">
        <Link
          href={hrefFor(type)}
          className={filterLink}
          aria-current={min ? undefined : "page"}
        >
          Any size
        </Link>
        {sizes.map((s) => (
          <Link
            key={s}
            href={hrefFor(type, s)}
            aria-current={s === min ? "page" : undefined}
            className={filterLink}
          >
            {s}+ seats
          </Link>
        ))}
      </nav>

      <h1 className="mb-6 text-4xl font-bold tracking-tight">Resources</h1>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 sm:rounded-md sm:border sm:border-rule sm:p-8 sm:period-grid lg:grid-cols-3">
        {resources.map((r) => (
          <ResourceCard key={r.slug} resource={r} popular={r.capacity > 20} />
        ))}
      </section>
    </>
  );
}
