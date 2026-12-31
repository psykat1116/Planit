import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ boardId: string }> }
) {
  try {
    const { userId, orgId } = await auth();
    if (!orgId || !userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { boardId } = await params;
    const board = { id: boardId, orgId };

    const [lists, cards] = await Promise.all([
      db.list.findMany({
        where: { board, archivedAt: { not: null } },
        select: { id: true, title: true, archivedAt: true },
        orderBy: { archivedAt: "desc" },
      }),
      // Cards in an archived list come back with the list.
      db.card.findMany({
        where: { list: { board, archivedAt: null }, archivedAt: { not: null } },
        select: {
          id: true,
          title: true,
          archivedAt: true,
          list: { select: { title: true } },
        },
        orderBy: { archivedAt: "desc" },
      }),
    ]);

    return NextResponse.json({ lists, cards });
  } catch (error) {
    console.log("[ARCHIVE_FETCH_ERROR]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
