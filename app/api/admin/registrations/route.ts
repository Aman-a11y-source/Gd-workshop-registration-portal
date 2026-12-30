import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { buildRegistrationFilter } from "@/lib/admin-query";
import { toRegistrationDTO } from "@/lib/mappers";
import type { AdminStatsDTO } from "@/lib/types";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const url = new URL(req.url);
    const filter = buildRegistrationFilter(url.searchParams);
    const col = await getRegistrationsCollection();

    // Run filtered rows + overall stats in parallel (no waterfall)
    const [docs, aggResult] = await Promise.all([
      col
        .find(filter, { projection: { passwordHash: 0 } })
        .sort({ createdAt: -1 })
        .limit(1000)
        .toArray(),
      col
        .aggregate<{
          summary: Array<{
            total: number;
            withLaptop: number;
            beginners: number;
            intermediate: number;
            advanced: number;
          }>;
          topDept: Array<{ _id: string; count: number }>;
        }>([
          {
            $facet: {
              summary: [
                {
                  $group: {
                    _id: null,
                    total: { $sum: 1 },
                    withLaptop: {
                      $sum: { $cond: ["$bringLaptop", 1, 0] },
                    },
                    beginners: {
                      $sum: {
                        $cond: [{ $eq: ["$experience", "Beginner"] }, 1, 0],
                      },
                    },
                    intermediate: {
                      $sum: {
                        $cond: [{ $eq: ["$experience", "Intermediate"] }, 1, 0],
                      },
                    },
                    advanced: {
                      $sum: {
                        $cond: [{ $eq: ["$experience", "Advanced"] }, 1, 0],
                      },
                    },
                  },
                },
              ],
              topDept: [
                { $group: { _id: "$department", count: { $sum: 1 } } },
                { $sort: { count: -1, _id: 1 } },
                { $limit: 1 },
              ],
            },
          },
        ])
        .toArray(),
    ]);

    const s = aggResult[0]?.summary[0];
    const stats: AdminStatsDTO = {
      total: s?.total ?? 0,
      withLaptop: s?.withLaptop ?? 0,
      beginners: s?.beginners ?? 0,
      intermediate: s?.intermediate ?? 0,
      advanced: s?.advanced ?? 0,
      topDepartment: aggResult[0]?.topDept[0]?._id ?? "—",
    };

    return NextResponse.json({
      registrations: docs.map(toRegistrationDTO),
      stats,
    });
  } catch (err) {
    console.error("[api/admin/registrations GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load registrations." },
      { status: 500 }
    );
  }
}
