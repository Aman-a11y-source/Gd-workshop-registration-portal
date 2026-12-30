import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { buildRegistrationFilter } from "@/lib/admin-query";
import { csvCell } from "@/lib/validation";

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
    const docs = await col
      .find(filter, { projection: { passwordHash: 0 } })
      .sort({ createdAt: -1 })
      .toArray();

    const headers = [
      "Registration ID",
      "Full Name",
      "Mobile Number",
      "Department",
      "Year of Study",
      "Roll Number",
      "Design Experience",
      "Bringing Laptop",
      "Registered At (IST)",
    ];

    const lines = [headers.map(csvCell).join(",")];
    for (const d of docs) {
      const istTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      }).format(d.createdAt);

      lines.push(
        [
          d.regCode,
          d.fullName,
          d.phone,
          d.department,
          d.year,
          d.rollNumber || "",
          d.experience,
          d.bringLaptop ? "Yes" : "No",
          istTime,
        ]
          .map(csvCell)
          .join(",")
      );
    }

    const csv = "\uFEFF" + lines.join("\r\n");
    const dateStamp = new Date().toISOString().slice(0, 10);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="mntc-gd-workshop-${dateStamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api/admin/export GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to export CSV." },
      { status: 500 }
    );
  }
}
