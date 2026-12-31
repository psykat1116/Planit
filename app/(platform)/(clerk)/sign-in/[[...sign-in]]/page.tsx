import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { authAppearance } from "../../_components/appearance";

export const metadata: Metadata = { title: "Sign in" };

const Page = () => {
  return <SignIn appearance={authAppearance} />;
};

export default Page;
