import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

// Plan limits configuration
const PLAN_LIMITS = {
  free: { messages: 50, tokens: 50000 },
  pro: { messages: 1000, tokens: 500000 },
  enterprise: { messages: Infinity, tokens: Infinity },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing signature" },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("[WEBHOOK] Signature verification failed:", err);
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const planId = session.metadata?.planId;

        if (userId && planId) {
          // In production: Update user's plan in database
          // await db.users.update({
          //   where: { id: userId },
          //   data: {
          //     plan: planId,
          //     stripeCustomerId: session.customer as string,
          //     stripeSubscriptionId: session.subscription as string,
          //     planLimits: PLAN_LIMITS[planId],
          //   },
          // });

          console.log(`[WEBHOOK] User ${userId} subscribed to ${planId}`);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const userId = subscription.metadata?.userId;

        if (userId) {
          const status = subscription.status;
          const cancelAtPeriodEnd = subscription.cancel_at_period_end;

          // In production: Update subscription status
          // await db.users.update({
          //   where: { id: userId },
          //   data: {
          //     subscriptionStatus: status,
          //     cancelAtPeriodEnd,
          //   },
          // });

          console.log(`[WEBHOOK] Subscription updated for user ${userId}: ${status}`);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const userId = subscription.metadata?.userId;

        if (userId) {
          // In production: Downgrade user to free plan
          // await db.users.update({
          //   where: { id: userId },
          //   data: {
          //     plan: "free",
          //     stripeSubscriptionId: null,
          //     planLimits: PLAN_LIMITS.free,
          //   },
          // });

          console.log(`[WEBHOOK] Subscription cancelled for user ${userId}`);
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        // In production: Send email notification, update UI warning
        // const user = await db.users.findFirst({
        //   where: { stripeCustomerId: customerId },
        // });
        // if (user) {
        //   await sendPaymentFailedEmail(user.email);
        // }

        console.log(`[WEBHOOK] Payment failed for customer ${customerId}`);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;
        const amount = invoice.amount_paid / 100;

        // In production: Create invoice record
        // await db.invoices.create({
        //   data: {
        //     stripeInvoiceId: invoice.id,
        //     customerId,
        //     amount,
        //     status: "paid",
        //     paidAt: new Date(),
        //   },
        // });

        console.log(`[WEBHOOK] Invoice paid: $${amount} for customer ${customerId}`);
        break;
      }

      default:
        console.log(`[WEBHOOK] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[WEBHOOK] Error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

// Note: In Next.js App Router, the raw body is automatically available
// No need for bodyParser config - use request.text() instead