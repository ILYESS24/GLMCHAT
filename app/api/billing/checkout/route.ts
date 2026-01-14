import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

// Plan configuration
const PLANS: Record<string, { monthlyPriceId: string; yearlyPriceId: string }> = {
  pro: {
    monthlyPriceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID || "price_xxx",
    yearlyPriceId: process.env.STRIPE_PRO_YEARLY_PRICE_ID || "price_yyy",
  },
  enterprise: {
    monthlyPriceId: process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID || "price_aaa",
    yearlyPriceId: process.env.STRIPE_ENTERPRISE_YEARLY_PRICE_ID || "price_bbb",
  },
};

export async function POST(request: NextRequest) {
  try {
    const { planId, interval } = await request.json();

    // Validate plan
    if (!planId || !PLANS[planId]) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    const plan = PLANS[planId];
    const priceId = interval === "year" ? plan.yearlyPriceId : plan.monthlyPriceId;

    // In production: Get user from auth and their Stripe customer ID
    // For now, we'll create a new customer each time
    const userId = "demo-user"; // Get from auth
    const userEmail = "demo@example.com"; // Get from auth

    // Check if user already has a Stripe customer
    let customerId: string | undefined;
    
    // In production: Look up existing customer from database
    // const existingCustomer = await db.users.findUnique({ where: { id: userId } });
    // if (existingCustomer?.stripeCustomerId) {
    //   customerId = existingCustomer.stripeCustomerId;
    // }

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      customer_email: customerId ? undefined : userEmail,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing?canceled=true`,
      metadata: {
        userId,
        planId,
      },
      subscription_data: {
        metadata: {
          userId,
          planId,
        },
      },
      // Allow promotion codes
      allow_promotion_codes: true,
      // Collect billing address
      billing_address_collection: "auto",
      // Tax collection (if configured)
      // automatic_tax: { enabled: true },
    });

    // Log audit event
    console.log(`[BILLING] Checkout session created for user ${userId}, plan: ${planId}`);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[BILLING] Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}