const User = require('../models/user');
const { createOrRetrieveCustomer, createCheckoutSession, constructEvent } = require('../services/stripe.service');

async function createSubscriptionSession(req, res) {
  try {
    const { priceId } = req.body;
    const userId = req.user.id; // Assuming auth middleware sets req.user

    const user = await User.findById(userId);
    if (!user) return res.status(404).send({ message: 'User not found' });

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await createOrRetrieveCustomer({
        email: user.email,
        name: user.name,
        metadata: { userId: user._id.toString(), tenantId: user.tenantId.toString() }
      });
      customerId = customer.id;
      user.stripeCustomerId = customerId;
      await user.save();
    }

    const session = await createCheckoutSession({
      customerId,
      priceId,
      successUrl: `${process.env.FRONTEND_ORIGIN}/billing/success`,
      cancelUrl: `${process.env.FRONTEND_ORIGIN}/billing/cancel`,
      metadata: { userId: user._id.toString() }
    });

    res.send({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Error creating subscription session:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function handleWebhook(req, res) {
  try {
    const event = constructEvent(req.rawBody, req.headers['stripe-signature']);

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        // Handle successful checkout
        const session = event.data.object;
        // Update user subscription status if needed
        break;
      case 'invoice.payment_succeeded':
        // Handle successful payment
        break;
      case 'invoice.payment_failed':
        // Handle failed payment
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.send({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).send({ message: 'Webhook error' });
  }
}

async function getCustomer(req, res) {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (!user || !user.stripeCustomerId) return res.status(404).send({ message: 'Customer not found' });

    // Note: In a real app, you might fetch from Stripe API here
    res.send({ customerId: user.stripeCustomerId });
  } catch (error) {
    console.error('Error getting customer:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

module.exports = { createSubscriptionSession, handleWebhook, getCustomer };
