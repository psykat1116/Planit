import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { authAppearance } from "../../_components/appearance";

export const metadata: Metadata = { title: "Sign up" };

const Page = () => {
  return <SignUp appearance={authAppearance} />;
};

export default Page;
