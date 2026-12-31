import React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Board } from "@prisma/client";
import StarButton from "@/components/StarButton";
import BoardOptions from "./BoardOptions";
import BoardTitleForm from "./BoardTitleForm";

interface BoardNavbarProps {
  data: Board;
  starred: boolean;
}

const BoardNavbar = ({ data, starred }: BoardNavbarProps) => {
  return (
    <header
      style={{ backgroundImage: `url(${data.imageFullUrl})` }}
      className="relative h-32 shrink-0 bg-brand-ink bg-cover bg-center text-white sm:h-40"
    >
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/30" />
      <div className="relative flex h-full flex-col justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between">
          <Link
            href={`/organization/${data.orgId}`}
            className="-ml-1.5 flex items-center gap-x-1 rounded-md py-1.5 pl-1 pr-2.5 text-sm font-medium transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Boards
          </Link>
          <div className="flex items-center gap-x-1">
            <StarButton
              boardId={data.id}
              title={data.title}
              starred={starred}
              className="hover:bg-white/20"
            />
            <BoardOptions id={data.id} orgId={data.orgId} />
          </div>
        </div>
        <div className="flex items-end justify-between gap-x-6">
          <div className="min-w-0 flex-1">
            <BoardTitleForm data={data} />
          </div>
          <a
            href={data.imageLinkHTML}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 pb-1 text-xs text-white/85 hover:text-white hover:underline sm:block"
          >
            Photo by {data.imageUserName}
          </a>
        </div>
      </div>
    </header>
  );
};

export default BoardNavbar;
