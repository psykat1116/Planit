import React from "react";
import { boardCardInclude } from "@/lib/cardQueries";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import ListContainer from "./_components/ListContainer";

interface PageProps {
  params: Promise<{
    boardId: string;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { orgId } = await auth();
  const { boardId } = await params;
  if (!orgId) {
    return redirect("/select-org");
  }
  const lists = await db.list.findMany({
    where: {
      boardId,
      archivedAt: null,
      board: {
        orgId,
      },
    },
    include: {
      cards: {
        where: { archivedAt: null },
        include: boardCardInclude,
        orderBy: {
          order: "asc",
        },
      },
    },
    orderBy: {
      order: "asc",
    },
  });
  const labels = await db.label.findMany({
    where: { boardId, board: { orgId } },
    orderBy: { createdAt: "asc" },
  });
  return <ListContainer data={lists} labels={labels} boardId={boardId} />;
};

export default Page;
