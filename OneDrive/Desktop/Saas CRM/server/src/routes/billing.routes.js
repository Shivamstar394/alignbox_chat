const express = require('express');
const { createSubscriptionSession, handleWebhook, getCustomer } = require('../controllers/billing.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/create-session', auth, createSubscriptionSession);
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);
router.get('/customer', auth, getCustomer);

module.exports = router;
