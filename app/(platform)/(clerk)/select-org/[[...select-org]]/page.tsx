import React from "react";
import type { Metadata } from "next";
import { OrganizationList } from "@clerk/nextjs";
import { authAppearance } from "../../_components/appearance";

export const metadata: Metadata = { title: "Choose a workspace" };

const Page = () => {
  return (
    <OrganizationList
      hidePersonal
      appearance={authAppearance}
      afterSelectOrganizationUrl={"/organization/:id"}
      afterCreateOrganizationUrl={"/organization/:id"}
    />
  );
};

export default Page;
