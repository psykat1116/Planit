import React from "react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import MobileSidebar from "./MobileSidebar";
import FormPopover from "@/components/form/FormPopover";

const Navbar = () => {
  return (
    <nav className="px-4 sm:px-6 fixed z-50 top-0 w-full h-16 border-b border-neutral-200 bg-white flex items-center">
      <MobileSidebar />
      <Logo />
      <div className="ml-auto flex items-center gap-x-3">
        <OrganizationSwitcher
          hidePersonal
          afterCreateOrganizationUrl="/organization/:id"
          afterLeaveOrganizationUrl="/select-org"
          afterSelectOrganizationUrl="/organization/:id"
          appearance={{
            elements: {
              rootBox: {
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              },
              organizationSwitcherTrigger: {
                height: "2.25rem",
                padding: "0 0.5rem",
              },
            },
          }}
        />
        <FormPopover align="end" side="bottom" sideOffset={14}>
          <Button size="sm" className="hidden md:inline-flex">
            <Plus className="h-4 w-4 mr-1.5" />
            New board
          </Button>
        </FormPopover>
        <FormPopover align="end" side="bottom" sideOffset={14}>
          <Button
            size="icon"
            className="md:hidden h-9 w-9"
            aria-label="New board"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </FormPopover>
        <UserButton
          appearance={{
            elements: {
              avatarBox: {
                height: 32,
                width: 32,
              },
            },
          }}
        />
      </div>
    </nav>
  );
};

export default Navbar;
