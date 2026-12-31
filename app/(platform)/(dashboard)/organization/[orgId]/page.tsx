import React, { Suspense } from "react";
import Info from "./_components/Info";
import BoardList from "./_components/BoardList";
import { checkSubscription } from "@/lib/subscription";

const Page = async () => {
  const isPro = await checkSubscription();
  return (
    <>
      <Info isPro={isPro} />
      <Suspense fallback={<BoardList.Skeleton />}>
        <BoardList />
      </Suspense>
    </>
  );
};

export default Page;
