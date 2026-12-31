import React from "react";
import { db } from "@/lib/db";
import StarButton from "@/components/StarButton";
import ArchivedBoards from "./ArchivedBoards";
import Hint from "@/components/Hint";
import { HelpCircle, Plus } from "lucide-react";
import FormPopover from "@/components/form/FormPopover";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { getAvailableCount } from "@/lib/orgLimit";
import { checkSubscription } from "@/lib/subscription";

const gridClassName = "mt-4 grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-3";

const BoardList = async () => {
  const { orgId, userId } = await auth();
  if (!orgId || !userId) return redirect("/select-org");

  const allBoards = await db.board.findMany({
    where: {
      orgId,
    },
    orderBy: {
      createdAt: "desc",
    },
    include: {
      stars: { where: { userId } },
    },
  });

  const archivedBoards = allBoards.filter((board) => board.archivedAt);
  // Starred boards come first. The rest stay newest first.
  const boards = allBoards
    .filter((board) => !board.archivedAt)
    .sort((a, b) => b.stars.length - a.stars.length);

  const usedCount = await getAvailableCount();
  const isPro = await checkSubscription();
  const remaining = Math.max(0, 5 - usedCount);

  return (
    <section>
      <div className="flex items-center justify-between gap-x-4">
        <h2 className="text-lg font-semibold text-brand-ink">Boards</h2>
        <div className="flex items-center gap-x-1.5 text-sm text-neutral-600">
          {isPro ? (
            "Unlimited boards"
          ) : (
            <>
              {remaining} of 5 free boards left
              <Hint
                side="top"
                sideOffset={6}
                description="Free workspaces can have up to 5 boards. Upgrade to Pro for unlimited boards."
              >
                <HelpCircle className="h-4 w-4" />
                <span className="sr-only">About the board limit</span>
              </Hint>
            </>
          )}
        </div>
      </div>
      <div className={gridClassName}>
        <FormPopover sideOffset={10} side="bottom" align="start">
          <button
            type="button"
            className="flex aspect-video w-full flex-col items-center justify-center gap-y-1.5 rounded-lg border border-dashed border-neutral-400 text-sm font-medium text-neutral-700 transition-colors hover:border-brand hover:bg-brand/5 hover:text-fuchsia-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Plus className="h-5 w-5" />
            New board
          </button>
        </FormPopover>
        {boards.map((b) => (
          <div key={b.id} className="group relative">
            <Link
              href={`/board/${b.id}`}
              className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <div
              style={{ backgroundImage: `url(${b.imageThumbUrl})` }}
              className="aspect-video rounded-lg bg-brand-ink bg-cover bg-center ring-brand ring-offset-2 transition-shadow group-hover:ring-2"
            />
            <p className="mt-2.5 truncate text-sm font-medium text-neutral-900 capitalize">
              {b.title}
            </p>
            </Link>
            <StarButton
              boardId={b.id}
              title={b.title}
              starred={b.stars.length > 0}
              className="absolute right-1.5 top-1.5 bg-black/45 hover:bg-black/65"
            />
          </div>
        ))}
      </div>
      <ArchivedBoards
        isPro={isPro}
        boards={archivedBoards.map(({ id, title, imageThumbUrl }) => ({
          id,
          title,
          imageThumbUrl,
        }))}
      />
    </section>
  );
};

BoardList.Skeleton = () => {
  return (
    <div>
      <Skeleton className="h-7 w-24" />
      <div className={gridClassName}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-video w-full rounded-lg" />
            <Skeleton className="mt-2.5 h-5 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BoardList;
