import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";
import LogoMark from "./LogoMark";

interface LogoProps {
  className?: string;
}

const Logo = ({ className }: LogoProps) => {
  return (
    <Link
      href="/"
      className={cn(
        "hover:opacity-75 transition items-center gap-x-2 hidden md:flex text-brand-ink",
        className
      )}
    >
      <LogoMark className="h-7 w-7" />
      <span className="text-lg font-semibold tracking-tight">Planit</span>
    </Link>
  );
};

export default Logo;
