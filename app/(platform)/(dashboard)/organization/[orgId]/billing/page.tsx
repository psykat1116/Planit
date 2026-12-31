import { getSubscription } from "@/lib/subscription";
import React from "react";
import { format } from "date-fns";
import Info from "../_components/Info";
import SubscriptionButton from "./_components/SubscriptionButton";

const Page = async () => {
  const { isPro, endedAt } = await getSubscription();
  return (
    <>
      <Info isPro={isPro} />
      <h2 className="text-lg font-semibold text-brand-ink">Billing</h2>
      <div className="mt-4 flex flex-col items-start justify-between gap-5 rounded-lg border border-neutral-200 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-neutral-900">
            {isPro ? "Pro plan" : "Free plan"}
          </p>
          <p className="mt-1 max-w-md text-sm text-neutral-600">
            {isPro
              ? "This workspace has unlimited boards. Manage your subscription in Stripe."
              : endedAt
                ? `Your Pro plan ended on ${format(endedAt, "MMMM d, yyyy")}. You can keep using your existing boards. Upgrade again for unlimited boards.`
                : "This workspace can have up to 5 boards. Upgrade to Pro for unlimited boards."}
          </p>
        </div>
        <SubscriptionButton isPro={isPro} />
      </div>
    </>
  );
};

export default Page;
