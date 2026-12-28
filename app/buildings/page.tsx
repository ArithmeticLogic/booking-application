import { getBuildings } from "@/lib/data";
import { Metadata } from "next";
import { getTypes } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";

export const metadata: Metadata = { title: "Buildings" };

const filterLink = "capitalize underline aria-[current=page]:font-bold";

// Dynamic: the answer depends on ?without=, which is different​
// on each visit, so this page can't be built in advance.​
export default async function BuildingsPage({
  searchParams,
}: PageProps<"/buildings">) {
  const query = await searchParams;

  const types = await getTypes();
  // To filter buildings that do not have a certain type
  const without = types.find((t) => t === query.without);
  if (query.without !== undefined && !without) notFound();

  const buildings = await getBuildings(without);

  return (
    // <> Placeholder because return can only return 1 thing
    <>
      <nav aria-label="Filter by type">
        <Link
          href="/buildings"
          className={filterLink}
          aria-current={without ? undefined : "page"}
        >
          All
        </Link>
        {types.map((t) => (
          <Link
            key={t}
            href={`/buildings?without=${t}`}
            aria-current={t === without ? "page" : undefined}
            className={filterLink}
          >
            {t}
          </Link>
        ))}
      </nav>

      <h1 className="text-4xl font-bold tracking-tight">Buildings</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {buildings.map((b) => (
          <li key={b.id} className="rounded-md border border-rule p-5">
            <h2 className="text-2xl font-bold">{b.name}</h2>
            <p>{b._count.resources} resources</p>
          </li>
        ))}
      </ul>
    </>
  );
}
