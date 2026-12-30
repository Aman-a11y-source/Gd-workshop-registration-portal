import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getAdminSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json(
      { error: "Invalid registration ID." },
      { status: 400 }
    );
  }

  try {
    const col = await getRegistrationsCollection();
    const res = await col.deleteOne({ _id: new ObjectId(id) });
    if (res.deletedCount === 0) {
      return NextResponse.json(
        { error: "Registration not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[api/admin/registrations DELETE] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete registration." },
      { status: 500 }
    );
  }
}
