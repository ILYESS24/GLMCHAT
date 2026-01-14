import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession, PLANS } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { planId, customerId } = body;

    // Validate plan
    const plan = PLANS[planId.toUpperCase() as keyof typeof PLANS];
    if (!plan || !plan.stripePriceId) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      );
    }

    // Create checkout session
    const result = await createCheckoutSession(
      customerId,
      plan.stripePriceId,
      `${process.env.NEXT_PUBLIC_APP_URL}/billing?success=true`,
      `${process.env.NEXT_PUBLIC_APP_URL}/billing?canceled=true`
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      sessionId: result.sessionId,
      url: result.url
    });

  } catch (error) {
    console.error('Subscribe API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return available plans
  return NextResponse.json({
    plans: Object.values(PLANS).map(plan => ({
      id: plan.id,
      name: plan.name,
      limits: plan.limits,
    }))
  });
}