import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

export async function POST() {
  try {
    // In production: Get user from auth and their Stripe customer ID from database
    const userId = "demo-user";
    
    // In production: Get customer ID from database
    // const user = await db.users.findUnique({ where: { id: userId } });
    // if (!user?.stripeCustomerId) {
    //   return NextResponse.json({ error: "No subscription found" }, { status: 400 });
    // }
    // const customerId = user.stripeCustomerId;

    // For demo, we'll use a placeholder
    const customerId = process.env.DEMO_STRIPE_CUSTOMER_ID || "cus_xxx";

    // Create portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing`,
    });

    console.log(`[BILLING] Portal session created for user ${userId}`);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[BILLING] Portal error:", error);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}