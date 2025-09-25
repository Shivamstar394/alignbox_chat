// src/services/stripe.service.js
const Stripe = require('stripe');
const config = require('../config');

const stripe = config.stripe.secretKey ? new Stripe(config.stripe.secretKey) : null;

async function createOrRetrieveCustomer({ email, name, metadata = {} }) {
  if (!stripe) throw new Error('Stripe not configured');
  const customer = await stripe.customers.create({ email, name, metadata });
  return customer;
}

async function createCheckoutSession({ customerId, priceId, successUrl, cancelUrl, metadata = {} }) {
  if (!stripe) throw new Error('Stripe not configured');
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    subscription_data: { metadata }
  });
  return session;
}

function constructEvent(rawBody, signature) {
  if (!stripe) throw new Error('Stripe not configured');
  if (!config.stripe.webhookSecret) throw new Error('Stripe webhook secret not configured');
  return stripe.webhooks.constructEvent(rawBody, signature, config.stripe.webhookSecret);
}

module.exports = { createOrRetrieveCustomer, createCheckoutSession, constructEvent };