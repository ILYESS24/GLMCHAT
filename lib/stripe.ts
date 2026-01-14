// Stripe Integration Library
// ========================
// This module handles all Stripe-related operations including:
// - Subscription management
// - Payment processing
// - Webhook handling
// - Usage-based billing

import Stripe from 'stripe';

// Initialize Stripe with secret key from environment
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
  typescript: true,
});

// Plan configurations
export const PLANS = {
  FREE: {
    id: 'free',
    name: 'Free',
    stripePriceId: null,
    limits: {
      messagesPerDay: 50,
      storageGB: 1,
      models: ['gpt-3.5-turbo'],
    }
  },
  PRO: {
    id: 'pro',
    name: 'Pro',
    stripePriceId: process.env.STRIPE_PRICE_PRO,
    limits: {
      messagesPerDay: 500,
      storageGB: 10,
      models: ['gpt-3.5-turbo', 'gpt-4', 'gpt-4o', 'claude-3-sonnet'],
    }
  },
  BUSINESS: {
    id: 'business',
    name: 'Business',
    stripePriceId: process.env.STRIPE_PRICE_BUSINESS,
    limits: {
      messagesPerDay: -1, // Unlimited
      storageGB: 100,
      models: ['*'], // All models
    }
  }
} as const;

export type PlanId = keyof typeof PLANS;

// Create Stripe customer
export async function createCustomer(email: string, name: string, userId: string) {
  try {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        userId,
      },
    });
    return { success: true, customerId: customer.id };
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    return { success: false, error: 'Failed to create customer' };
  }
}

// Create checkout session for subscription
export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
) {
  try {
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
    });
    
    return { success: true, sessionId: session.id, url: session.url };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return { success: false, error: 'Failed to create checkout session' };
  }
}

// Create portal session for managing subscription
export async function createPortalSession(customerId: string, returnUrl: string) {
  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });
    
    return { success: true, url: session.url };
  } catch (error) {
    console.error('Error creating portal session:', error);
    return { success: false, error: 'Failed to create portal session' };
  }
}

// Get subscription details
export async function getSubscription(subscriptionId: string) {
  try {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    return { success: true, subscription };
  } catch (error) {
    console.error('Error retrieving subscription:', error);
    return { success: false, error: 'Failed to retrieve subscription' };
  }
}

// Cancel subscription
export async function cancelSubscription(subscriptionId: string) {
  try {
    const subscription = await stripe.subscriptions.cancel(subscriptionId);
    return { success: true, subscription };
  } catch (error) {
    console.error('Error canceling subscription:', error);
    return { success: false, error: 'Failed to cancel subscription' };
  }
}

// Update subscription (change plan)
export async function updateSubscription(subscriptionId: string, newPriceId: string) {
  try {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    
    const updatedSubscription = await stripe.subscriptions.update(subscriptionId, {
      items: [
        {
          id: subscription.items.data[0].id,
          price: newPriceId,
        },
      ],
      proration_behavior: 'create_prorations',
    });
    
    return { success: true, subscription: updatedSubscription };
  } catch (error) {
    console.error('Error updating subscription:', error);
    return { success: false, error: 'Failed to update subscription' };
  }
}

// Get invoices for a customer
export async function getInvoices(customerId: string, limit = 10) {
  try {
    const invoices = await stripe.invoices.list({
      customer: customerId,
      limit,
    });
    
    return { 
      success: true, 
      invoices: invoices.data.map(inv => ({
        id: inv.id,
        number: inv.number,
        amount: inv.amount_paid / 100,
        currency: inv.currency,
        status: inv.status,
        date: new Date(inv.created * 1000),
        pdfUrl: inv.invoice_pdf,
      }))
    };
  } catch (error) {
    console.error('Error retrieving invoices:', error);
    return { success: false, error: 'Failed to retrieve invoices' };
  }
}

// Report usage for metered billing
export async function reportUsage(subscriptionItemId: string, quantity: number) {
  try {
    const usageRecord = await stripe.subscriptionItems.createUsageRecord(
      subscriptionItemId,
      {
        quantity,
        timestamp: Math.floor(Date.now() / 1000),
        action: 'increment',
      }
    );
    
    return { success: true, usageRecord };
  } catch (error) {
    console.error('Error reporting usage:', error);
    return { success: false, error: 'Failed to report usage' };
  }
}

// Verify webhook signature
export function verifyWebhookSignature(payload: string, signature: string) {
  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
    return { success: true, event };
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return { success: false, error: 'Invalid signature' };
  }
}

// Handle webhook events
export async function handleWebhookEvent(event: Stripe.Event) {
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      // Handle successful checkout
      console.log('Checkout completed:', session.id);
      // Update user subscription in database
      break;
    }
    
    case 'customer.subscription.created':
    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription;
      // Update subscription status in database
      console.log('Subscription updated:', subscription.id, subscription.status);
      break;
    }
    
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      // Handle subscription cancellation
      console.log('Subscription canceled:', subscription.id);
      // Downgrade user to free plan
      break;
    }
    
    case 'invoice.payment_succeeded': {
      const invoice = event.data.object as Stripe.Invoice;
      // Handle successful payment
      console.log('Payment succeeded:', invoice.id);
      break;
    }
    
    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice;
      // Handle failed payment
      console.log('Payment failed:', invoice.id);
      // Notify user, possibly downgrade or suspend
      break;
    }
    
    default:
      console.log('Unhandled webhook event:', event.type);
  }
  
  return { success: true };
}

export default stripe;