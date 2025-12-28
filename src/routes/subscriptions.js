const express = require('express');
const router = express.Router();
const { ensureAuth } = require('../middleware/auth');
const subscriptionController = require('../controllers/subscriptionController');

// Get all trainers for subscription
router.get('/trainers', ensureAuth, subscriptionController.getAlltrainersForSubscription);

// Get user's subscriptions
router.get('/my-subscriptions', ensureAuth, subscriptionController.getMySubscriptions);

// Purchase subscription
router.post('/purchase', ensureAuth, subscriptionController.purchaseSubscription);

// Check subscription status
router.get('/check/:trainerId', ensureAuth, subscriptionController.checkSubscription);

module.exports = router;
