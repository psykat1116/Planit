import { cardDetailsInclude } from "@/lib/cardQueries";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ cardId: string }> }
) {
  try {
    const { userId, orgId } = await auth();
    const { cardId } = await params;

    if (!orgId || !userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (cardId === "undefined") {
      return new NextResponse("Card ID is required", { status: 400 });
    }

    const card = await db.card.findUnique({
      where: {
        id: cardId,
        list: {
          board: {
            orgId,
          },
        },
      },
      include: cardDetailsInclude,
    });

    return NextResponse.json(card);
  } catch (error) {
    console.log("[CARD_FETCH_ERROR]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
