const express = require('express');
const router = express.Router();
const { ensureAuth, ensureGuest } = require('../middleware/auth');
const { getHome, getDashboard } = require('../controllers/indexController');

router.get('/', ensureGuest, getHome);
router.get('/dashboard', ensureAuth, getDashboard);

// Alias: support direct /log path by redirecting to /workouts/log
router.get('/log', ensureAuth, (req, res) => res.redirect('/workouts/log'));

module.exports = router;
