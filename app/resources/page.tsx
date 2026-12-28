import ResourceCard from "../_components/resource-card";
import { getTypes } from "@/lib/data";
import { getResources } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";

export const metadata = {
  title: "Resources",
};

const filterLink = "capitalize underline aria-[current=page]:font-bold";

export default async function ResourcesPage({
  searchParams,
}: PageProps<"/resources">) {
  const query = await searchParams;

  const types = await getTypes();
  const type = types.find((t) => t === query.type);

  if (query.type !== undefined && !type) notFound();

  const resources = await getResources(type);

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

      <h1 className="mb-6 text-4xl font-bold tracking-tight">Resources</h1>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 sm:rounded-md sm:border sm:border-rule sm:p-8 sm:period-grid lg:grid-cols-3">
        {resources.map((r) => (
          <ResourceCard key={r.slug} resource={r} popular={r.capacity > 20} />
        ))}
      </section>
    </>
  );
}
