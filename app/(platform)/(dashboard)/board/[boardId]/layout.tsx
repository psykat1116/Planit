import React from "react";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import BoardNavbar from "./_components/BoardNavbar";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ boardId: string }>;
}) {
  const { boardId } = await params;
  const { orgId } = await auth();
  if (!orgId) {
    return { title: "Board" };
  }
  const board = await db.board.findUnique({
    where: {
      id: boardId,
      orgId,
    },
  });
  return {
    title: board?.title || "Board",
  };
}

const BoardIdLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ boardId: string }>;
}) => {
  const { boardId } = await params;
  const { orgId, userId } = await auth();
  if (!orgId || !userId) {
    return redirect("/select-org");
  }

  const board = await db.board.findUnique({
    where: {
      id: boardId,
      orgId,
    },
    include: {
      stars: { where: { userId } },
    },
  });

  if (!board) {
    return notFound();
  }

  if (board.archivedAt) {
    return redirect(`/organization/${orgId}`);
  }

  return (
    <div className="flex h-full flex-col bg-white pt-16">
      <BoardNavbar data={board} starred={board.stars.length > 0} />
      <main className="min-h-0 flex-1">{children}</main>
    </div>
  );
};

export default BoardIdLayout;
