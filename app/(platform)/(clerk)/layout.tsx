import React from "react";
import Logo from "@/components/Logo";
import BoardPreview from "@/components/BoardPreview";

const ClerkLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-2">
      <div className="flex flex-col px-6 py-6 sm:px-10">
        <Logo className="flex w-fit" />
        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>
      <aside className="hidden flex-col justify-center gap-y-12 overflow-hidden bg-brand-ink pl-14 lg:flex xl:pl-20">
        <div className="max-w-md pr-8 text-white">
          <p className="text-4xl font-bold leading-tight text-balance">
            Planit helps your team move work forward.
          </p>
          <p className="mt-4 text-base text-white/75">
            Put every task on a board, share it with your workspace, and see
            what moves next.
          </p>
        </div>
        <BoardPreview />
      </aside>
    </div>
  );
};

export default ClerkLayout;
