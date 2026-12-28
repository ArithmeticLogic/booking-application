import { getBooking } from "@/lib/data";
import { formatSlot } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";

// Not correctly generated to actual booking, currently static.
export const metadata: Metadata = {
  title: "Booking",
};

export default async function BookingPage({
  params,
}: PageProps<"/bookings/[id]">) {
  const { id } = await params;
  const booking = await getBooking(id);
  if (!booking) notFound();

  return (
    <article>
      <h1>{booking.resource.name}</h1>
      <p>{formatSlot(booking.startsAt, booking.endsAt)}</p>
      <p>In the {booking.resource.building.name}</p>
      <Link href="/bookings">Back to all bookings</Link>
    </article>
  );
}
