const express = require('express');
const router = express.Router();
const { ensureJwt } = require('../middleware/jwtAuth');
const { ensureAuth } = require('../middleware/auth');
const chatController = require('../controllers/chatController');

// Chat main page
router.get('/', ensureAuth, (req, res) => {
  res.render('chat', { title: 'Chat', currentUser: req.user });
});

// trainee profile page (trainer only) - must be before other routes to avoid conflicts
router.get('/trainee/:traineeId', ensureAuth, chatController.gettraineeProfile);

// trainer profile page (trainee only)
router.get('/trainer/:trainerId', ensureAuth, chatController.gettrainerProfile);

// Get all trainers
router.get('/trainers', ensureJwt, chatController.gettrainers);

// Get all users (for trainers only)
router.get('/users', ensureJwt, chatController.getAllUsers);

// Get chat history with a specific user
router.get('/history/:otherUserId', ensureJwt, chatController.getChatHistory);

// Get all conversations
router.get('/conversations', ensureJwt, chatController.getConversations);

// Mark messages as read
router.put('/read/:otherUserId', ensureJwt, chatController.markAsRead);

// Get unread message count
router.get('/unread-count', ensureJwt, chatController.getUnreadCount);

// Send message (API endpoint for task assignment)
router.post('/history/:receiverId', ensureJwt, chatController.sendMessage);

// Mark task as completed
router.put('/task/:messageId/complete', ensureJwt, chatController.completeTask);

// Get trainee progress (trainer only)
router.get('/trainee/:traineeId/progress', ensureJwt, chatController.gettraineeProgress);

// Get current user's tasks (for trainees)
router.get('/my-tasks', ensureJwt, chatController.getMyTasks);

// Get tasks from a specific trainer (for trainees)
router.get('/trainer/:trainerId/tasks', ensureJwt, chatController.getTasksFromtrainer);

module.exports = router;
