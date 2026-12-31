import Stripe from "stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature") as string;
  let event: Stripe.Event;

  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    return new Response("[WEBHOOK_ERROR]", { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === "checkout.session.completed") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    if (!session?.metadata?.orgId) {
      return new Response("[ORGID_REQUIRED]", { status: 400 });
    }

    const orgId = session.metadata.orgId;
    const data = {
      stripeCustomerId: subscription.customer as string,
      stripeSubscriptionId: subscription.id,
      stripePriceId: subscription.items.data[0].price.id,
      stripeCurrentPeriodEnd: new Date(
        subscription.items.data[0].current_period_end * 1000
      ),
    };

    // A workspace that was Pro before already has a row, so replace it.
    await db.orgSubscription.upsert({
      where: { orgId },
      create: { orgId, ...data },
      update: data,
    });
  }

  if (event.type === "invoice.payment_succeeded") {
    // The webhook endpoint's API version decides the payload shape: versions
    // before 2025-03-31 send `subscription` at the top level of the invoice.
    const invoice = event.data.object as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription | null;
    };
    const invoiceSubscription =
      invoice.parent?.subscription_details?.subscription ??
      invoice.subscription;

    // One-off invoices do not belong to a subscription.
    if (!invoiceSubscription) {
      return new NextResponse(null, { status: 200 });
    }

    const subscription = await stripe.subscriptions.retrieve(
      typeof invoiceSubscription === "string"
        ? invoiceSubscription
        : invoiceSubscription.id
    );

    // The first invoice can arrive before the checkout event has saved the row.
    // That event stores the same dates, so there is nothing to do here then.
    await db.orgSubscription.updateMany({
      where: {
        stripeSubscriptionId: subscription.id,
      },
      data: {
        stripePriceId: subscription.items.data[0].price.id,
        stripeCurrentPeriodEnd: new Date(
          subscription.items.data[0].current_period_end * 1000
        ),
      },
    });
  }

  return new NextResponse(null, { status: 200 });
}
