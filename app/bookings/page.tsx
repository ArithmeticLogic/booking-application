import { getBookings } from "@/lib/data";
import { formatSlot } from "@/lib/format";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";

export const metadata = {
  title: "My bookings",
};

// Dynamic: bookings change all day, so read the database on every request.
// Static would keep showing the bookings from the last build.
export default async function BookingsPage() {
  await connection(); // Ensure the database connection is established before fetching bookings.
  const bookings = await getBookings();

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Bookings</h1>
      {bookings.length === 0 ? ( // If 0 show no bookings, else show bookings.
        <p className="mt-6">No bookings yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left">
            <caption className="text-left">All bookings, soonest first</caption>
            <thead>
              <tr>
                <th scope="col">Resource</th>
                <th scope="col">Building</th>
                <th scope="col">When</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link
                      href={`/resources/${b.resource.slug}`}
                      className="underline"
                    >
                      {b.resource.name}
                    </Link>
                  </td>
                  <td>{b.resource.building.name}</td>
                  <td>{formatSlot(b.startsAt, b.endsAt)}</td>
                  <td>
                    <Link href={`/bookings/${b.id}`} className="underline">
                      {formatSlot(b.startsAt, b.endsAt)}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
