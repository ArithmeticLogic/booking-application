import { notFound } from "next/navigation";
import { getResource } from "@/lib/data";
import { getBookingsForResource } from "@/lib/data";
import { formatSlot } from "@/lib/format";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);

  return { title: resource?.name };
}

export default async function ResourcePage({
  params,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource) notFound();
  const bookings = await getBookingsForResource(slug);

  return (
    <article
      data-type={resource.type}
      className="space-y-4 rounded-md bg-(--block) p-6 text-(--on-block) sm:p-8"
    >
      <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {resource.name}
      </h1>
      <p className="border-t border-current/25 pt-4 text-xl font-semibold tabular-nums">
        Up to {resource.capacity} people
      </p>
      <p>In the {resource.building.name}</p>

      <h2 className="text-2xl font-bold">Bookings</h2>
      {bookings.length === 0 ? ( // If 0 show no bookings, else show bookings.
        <p className="mt-6">No bookings yet.</p>
      ) : (
        <>
          <p className="mt-6">{bookings.length} bookings</p>
          <ul className="mt-6">
            {bookings.map((b) => (
              <li key={b.id}>{formatSlot(b.startsAt, b.endsAt)}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
