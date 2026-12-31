"use client";
import React from "react";
import { useOrganization } from "@clerk/nextjs";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

interface InfoProps {
  isPro: boolean;
}

const Info = ({ isPro }: InfoProps) => {
  const { organization, isLoaded } = useOrganization();
  // The organization is null until OrgControl sets the active one.
  if (!isLoaded || !organization) {
    return <Info.Skeleton />;
  }
  return (
    <div className="mb-10 flex items-center gap-x-4">
      <div className="w-14 h-14 relative shrink-0">
        <Image
          fill
          sizes="56px"
          src={organization.imageUrl}
          alt=""
          className="rounded-lg object-cover"
        />
      </div>
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-bold tracking-tight text-brand-ink capitalize">
          {organization.name}
        </h1>
        <p className="text-sm text-neutral-600">
          {isPro ? "Pro plan" : "Free plan"}
        </p>
      </div>
    </div>
  );
};

Info.displayName = "Info";

Info.Skeleton = () => {
  return (
    <div className="mb-10 flex items-center gap-x-4">
      <Skeleton className="h-14 w-14 rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
};

export default Info;
