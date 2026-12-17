import "server-only"; // Cannot be used by client components
import { prisma } from "@/lib/prisma";

// Every building, A to Z, with how many resources it has.
// Select, not include: only the fields the page shows leave the database.
export async function getBuildings() {
  return prisma.building.findMany({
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
export async function getResources() {
  return prisma.resource.findMany({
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
