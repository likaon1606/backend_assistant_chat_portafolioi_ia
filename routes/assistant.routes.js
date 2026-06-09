const express = require('express');

const {
  getFaqController,
  getAssistantStatusController,
  postAssistantAskController,
  postAssistantChatController,
} = require('../controllers/assistantController');
const { assistantChatRateLimitMiddleware } = require('../middlewares/assistantChatRateLimitMiddleware');

const router = express.Router();

router.get('/faq', getFaqController);
router.get('/status', getAssistantStatusController);
router.post('/ask', postAssistantAskController);
router.post('/chat', assistantChatRateLimitMiddleware, postAssistantChatController);

module.exports = { assistantRouter: router };
