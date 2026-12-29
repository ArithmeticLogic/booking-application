import "server-only"; // Cannot be used by client components
import { prisma } from "@/lib/prisma";
import type { ResourceType } from "@prisma/client";

// Every building, A to Z, with how many resources it has.
// Select, not include: only the fields the page shows leave the database.
export async function getBuildings(without?: ResourceType) {
  return prisma.building.findMany({
    where: {
      resources: without ? { none: { type: without } } : undefined,
    },
    orderBy: { name: "asc" },
    // Only the fields you list leave the database
    select: {
      id: true,
      name: true,
      // Counts resources without loading them
      _count: {
        select: {
          resources: true,
        },
      },
    },
  });
}

// Every booking, soonest first, with its resource and that resource's building.
// No user: this page is public, so names and emails never leave the database.
export async function getBookings() {
  return prisma.booking.findMany({
    orderBy: {
      startsAt: "asc",
    },
    select: {
      id: true,
      startsAt: true,
      endsAt: true,
      resource: {
        select: {
          slug: true,
          name: true,
          building: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
}

// The id arrives as text. "abc" becomes NaN, and NaN makes Prisma
// throw an error, so if it isn't a whole number, it's not found.
export async function getBooking(idFromUrl: string) {
  const id = Number(idFromUrl);
  if (!Number.isInteger(id)) return null;

  return prisma.booking.findUnique({
    where: { id },
    select: {
      startsAt: true,
      endsAt: true,
      resource: {
        select: { name: true, building: { select: { name: true } } },
      },
    },
  });
}

export async function getBookingsForResource(slug: string) {
  return prisma.booking.findMany({
    orderBy: {
      startsAt: "asc",
    },
    where: {
      resource: {
        slug,
      },
    },
    select: {
      id: true,
      startsAt: true,
      endsAt: true,
      resource: {
        select: {
          slug: true,
          name: true,
        },
      },
    },
  });
}

export async function getTypes() {
  const rows = await prisma.resource.findMany({
    distinct: ["type"],
    orderBy: { type: "asc" },
    select: { type: true },
  });
  return rows.map((row) => row.type);
}

// One resource by its slug, or null if there isn't one.
export async function getResource(slug: string) {
  return prisma.resource.findUnique({
    where: {
      slug,
    },
    select: {
      name: true,
      type: true,
      capacity: true,
      building: {
        select: {
          name: true,
        },
      },
    },
  });
}

// All resources by their slug, or an empty array if there aren't any.
export async function getResources(type?: ResourceType, min?: number) {
  return prisma.resource.findMany({
    where: {
      type,
      capacity: {
        gte: min,
      },
    },
    orderBy: {
      name: "asc",
    },
    select: {
      id: true,
      slug: true,
      name: true,
      type: true,
      capacity: true,
    },
  });
}
