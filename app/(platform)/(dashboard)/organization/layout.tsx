import React from "react";
import Sidebar from "../_components/Sidebar";

const OrganizationLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto flex max-w-6xl gap-x-12 px-4 pt-24 pb-16 sm:px-6">
      <aside className="hidden w-56 shrink-0 md:block">
        <Sidebar />
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
};

export default OrganizationLayout;
