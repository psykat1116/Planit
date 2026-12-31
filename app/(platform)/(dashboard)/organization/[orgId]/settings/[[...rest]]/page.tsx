import React from "react";
import { OrganizationProfile } from "@clerk/nextjs";

const Page = () => {
  return (
    <OrganizationProfile
      appearance={{
        variables: { colorPrimary: "#171717" },
        elements: {
          rootBox: { width: "100%" },
          cardBox: {
            width: "100%",
            maxWidth: "none",
            boxShadow: "none",
            border: "1px solid #e5e5e5",
          },
        },
      }}
    />
  );
};

export default Page;
