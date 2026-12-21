const express = require('express');
const { body } = require('express-validator');
const portfolioController = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Protected user portfolio routes
router.get('/me', protect, portfolioController.getMyPortfolio);
router.put('/me', protect, portfolioController.updateMyPortfolio);
router.post('/me/publish', protect, portfolioController.publishPortfolio);
router.get('/me/analytics', protect, portfolioController.getMyAnalytics);
router.patch('/me/messages/:messageId/read', protect, portfolioController.markMessageRead);
router.get('/check-slug/:slug', protect, portfolioController.checkSlugAvailability);

router.post('/me/upload/image', protect, upload.single('image'), portfolioController.uploadAsset);
router.post('/me/upload/resume', protect, upload.single('resume'), portfolioController.uploadAsset);

// Public portfolio routes
router.get('/public/:slug', portfolioController.getPublicPortfolio);
router.post('/public/:slug/project-click/:projectId', portfolioController.trackProjectClick);
router.post(
  '/public/:slug/contact',
  [
    body('senderName').trim().notEmpty().withMessage('Your name is required'),
    body('senderEmail').isEmail().withMessage('Valid email is required'),
    body('message').trim().isLength({ min: 5 }).withMessage('Message must be at least 5 characters'),
  ],
  portfolioController.submitContactMessage
);

module.exports = router;
