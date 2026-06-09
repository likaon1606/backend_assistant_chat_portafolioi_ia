const { PORTFOLIO_FAQ, findPortfolioAnswer } = require('../data/portfolioFaq');
const { inferCta } = require('../data/portfolioLinks');
const { getAssistantAiPublicStatus } = require('../config/assistantAi.config');
const { generateAssistantChatReply } = require('../services/assistantAi.service');

const getFaqController = async (_req, res) => {
  try {
    res.status(200).json({
      items: PORTFOLIO_FAQ.map(({ id, keywords, answer }) => ({
        id,
        keywords,
        answer,
      })),
    });
  } catch (error) {
    console.error('Error fetching portfolio FAQ:', error);
    res.status(500).json({ message: 'No se pudo cargar la ayuda.' });
  }
};

const getAssistantStatusController = async (_req, res) => {
  try {
    const aiStatus = getAssistantAiPublicStatus();

    return res.status(200).json({
      ...aiStatus,
      chatModes: ['security', 'intent', 'ai', 'fallback', 'default'],
    });
  } catch (error) {
    console.error('Error fetching assistant status:', error);
    return res.status(500).json({ message: 'No se pudo consultar el estado del asistente.' });
  }
};

const postAssistantAskController = async (req, res) => {
  try {
    const message = req.body?.message ?? '';
    const answer = findPortfolioAnswer(message);

    res.status(200).json({
      answer,
      source: 'keywords',
      cta: inferCta(message),
    });
  } catch (error) {
    console.error('Error processing assistant ask:', error);
    res.status(500).json({ message: 'No se pudo procesar la consulta.' });
  }
};

const postAssistantChatController = async (req, res) => {
  try {
    const message = req.body?.message ?? '';

    if (!String(message).trim()) {
      return res.status(400).json({ message: 'El mensaje es obligatorio.' });
    }

    const result = await generateAssistantChatReply(message);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error processing assistant chat:', error);
    return res.status(500).json({ message: 'No se pudo procesar la consulta.' });
  }
};

module.exports = {
  getFaqController,
  getAssistantStatusController,
  postAssistantAskController,
  postAssistantChatController,
};
