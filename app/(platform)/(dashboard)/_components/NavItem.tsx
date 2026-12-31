"use client";
import React from "react";
import { Organization } from "./Sidebar";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import { Activity, CreditCard, Layout, Settings } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface NavItemProps {
  isActive: boolean;
  isExpanded: boolean;
  onExpand: (id: string) => void;
  organization: Organization;
}

const NavItem = ({
  isActive,
  isExpanded,
  onExpand,
  organization,
}: NavItemProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const routes = [
    {
      label: "Boards",
      icon: <Layout className="h-4 w-4 mr-2" />,
      href: `/organization/${organization.id}`,
    },
    {
      label: "Activity",
      icon: <Activity className="h-4 w-4 mr-2" />,
      href: `/organization/${organization.id}/activity`,
    },
    {
      label: "Settings",
      icon: <Settings className="h-4 w-4 mr-2" />,
      href: `/organization/${organization.id}/settings`,
    },
    {
      label: "Billing",
      icon: <CreditCard className="h-4 w-4 mr-2" />,
      href: `/organization/${organization.id}/billing`,
    },
  ];

  const onClick = (href: string) => {
    router.push(href);
  };

  return (
    <AccordionItem value={organization.id} className="border-none">
      <AccordionTrigger
        onClick={() => onExpand(organization.id)}
        className={cn(
          "flex items-center gap-x-2 p-2 text-neutral-800 rounded-md hover:bg-neutral-100 transition text-start no-underline hover:no-underline",
          isActive && !isExpanded && "bg-brand/10 text-fuchsia-800 hover:bg-brand/10"
        )}
      >
        <div className="flex min-w-0 items-center gap-x-2.5">
          <div className="w-7 h-7 relative shrink-0">
            <Image
              src={organization.imageUrl}
              alt=""
              fill
              sizes="28px"
              className="rounded-sm object-cover"
            />
          </div>
          <span className="font-medium text-sm truncate">
            {organization.name}
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pt-1 pb-2 text-neutral-700">
        {routes.map((route) => (
          <Button
            key={route.href}
            aria-current={pathname === route.href ? "page" : undefined}
            size="sm"
            onClick={() => onClick(route.href)}
            className={cn(
              "w-full font-normal justify-start pl-11 mb-0.5 hover:bg-neutral-100",
              pathname === route.href &&
                "bg-brand/10 font-medium text-fuchsia-800 hover:bg-brand/10 hover:text-fuchsia-800"
            )}
            variant="ghost"
          >
            {route.icon}
            {route.label}
          </Button>
        ))}
      </AccordionContent>
    </AccordionItem>
  );
};

NavItem.displayName = "NavItem";

NavItem.Skeleton = () => {
  return (
    <div className="flex items-center gap-x-2.5 p-2">
      <Skeleton className="h-7 w-7 shrink-0 rounded-sm" />
      <Skeleton className="h-5 w-full" />
    </div>
  );
};
export default NavItem;
