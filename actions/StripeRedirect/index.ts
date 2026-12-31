"use server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { InputType, ReturnType } from "./types";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { StripeRediect } from "./schema";
import { ACTION, ENTITY_TYPE } from "@prisma/client";
import { createAuditLog } from "@/lib/CreateAuditLog";
import { absoluteURL } from "@/lib/utils";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

/**
 * Whether Stripe still has a subscription that can be managed or paid. False
 * once it has ended, so the workspace can start a new one.
 */
const hasOpenSubscription = async (subscriptionId: string | null) => {
  if (!subscriptionId) return false;

  try {
    const { status } = await stripe.subscriptions.retrieve(subscriptionId);
    return status !== "canceled" && status !== "incomplete_expired";
  } catch (error) {
    if (
      error instanceof Stripe.errors.StripeError &&
      error.code === "resource_missing"
    ) {
      return false;
    }
    throw error;
  }
};

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  const user = await currentUser();
  if (!userId || !orgId || !user) {
    return {
      error: "Unauthorized",
    };
  }

  const settingsURL = absoluteURL(`/organization/${orgId}`);
  let url = "";

  try {
    const orgSubscription = await db.orgSubscription.findFirst({
      where: {
        orgId,
      },
    });

    if (
      orgSubscription?.stripeCustomerId &&
      (await hasOpenSubscription(orgSubscription.stripeSubscriptionId))
    ) {
      const stripeSession = await stripe.billingPortal.sessions.create({
        customer: orgSubscription.stripeCustomerId,
        return_url: settingsURL,
      });

      url = stripeSession.url;
    } else {
      const stripeSession = await stripe.checkout.sessions.create({
        success_url: settingsURL,
        cancel_url: settingsURL,
        allowed_payment_method_types: ["card"],
        mode: "subscription",
        billing_address_collection: "auto",
        customer_email: user.emailAddresses[0].emailAddress,
        line_items: [
          {
            price_data: {
              currency: "INR",
              product_data: {
                name: "Planit Pro",
                description: "Unlimited boards for your workspace.",
              },
              unit_amount: 9900,
              recurring: {
                interval: "month",
              },
            },
            quantity: 1,
          },
        ],
        metadata: {
          orgId,
        },
      });

      url = stripeSession.url || "";
    }
  } catch (error) {
    return {
      error: "Something went wrong",
    };
  }

  revalidatePath(`/organization/${orgId}`);
  return { data: url };
};

export const stripeRedirect = createSafeAction(StripeRediect, handler);
