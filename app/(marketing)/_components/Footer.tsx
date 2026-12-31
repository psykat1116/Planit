import React from "react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 sm:px-8">
      <Logo className="flex" />
      <div className="-mx-4 flex items-center text-neutral-600">
        <Button variant="ghost">Privacy Policy</Button>
        <Button variant="ghost">Terms of Service</Button>
      </div>
    </footer>
  );
};

export default Footer;
