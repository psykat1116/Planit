import React, { Suspense } from "react";
import Info from "../_components/Info";
import ActivityList from "./_components/ActivityList";
import { checkSubscription } from "@/lib/subscription";

const Page = async () => {
  const isPro = await checkSubscription();
  return (
    <>
      <Info isPro={isPro} />
      <h2 className="text-lg font-semibold text-brand-ink">Activity</h2>
      <Suspense fallback={<ActivityList.Skeleton />}>
        <ActivityList />
      </Suspense>
    </>
  );
};

export default Page;
