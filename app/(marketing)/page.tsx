import BoardPreview from "@/components/BoardPreview";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const features = [
  {
    title: "Plan on boards",
    description:
      "Break a project into lists and cards, then drag them into the order you'll work in.",
  },
  {
    title: "Share a workspace",
    description:
      "Invite your team once and everyone sees the same boards, lists and cards.",
  },
  {
    title: "See what changed",
    description:
      "Every card and workspace keeps an activity log of who did what, and when.",
  },
];

const Page = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="pt-14 sm:pt-20">
        <h1 className="max-w-4xl text-[2.5rem] font-bold leading-[1.1] tracking-tight text-balance text-brand-ink sm:text-6xl lg:text-7xl lg:leading-[1.05]">
          Planit helps your team move work forward.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-600">
          Put every task on a board, share it with your workspace, and see what
          moves next.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button size="lg" className="text-base" asChild>
            <Link href="/sign-up">Get Planit for free</Link>
          </Button>
          <p className="text-sm text-neutral-600">
            Your first 5 boards are free.
          </p>
        </div>
      </section>
      <section className="mt-14 overflow-hidden rounded-xl bg-brand-ink py-10 pl-6 sm:mt-20 sm:py-14 sm:pl-14 lg:p-16">
        <BoardPreview listClassName="sm:w-60 lg:w-auto lg:flex-1" />
      </section>
      <section className="grid gap-x-12 gap-y-10 py-16 sm:py-24 md:grid-cols-3">
        {features.map(({ title, description }) => (
          <div key={title}>
            <h2 className="text-lg font-semibold text-brand-ink">{title}</h2>
            <p className="mt-2 text-base text-neutral-600">{description}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Page;
