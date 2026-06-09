const WINDOW_MS = Number(process.env.ASSISTANT_CHAT_RATE_WINDOW_MS) || 15 * 60 * 1000;
const MAX_REQUESTS = Number(process.env.ASSISTANT_CHAT_RATE_MAX) || 25;

const buckets = new Map();

const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];

  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }

  return req.ip || req.socket?.remoteAddress || 'unknown';
};

const assistantChatRateLimitMiddleware = (req, res, next) => {
  const ip = getClientIp(req);
  const now = Date.now();
  let bucket = buckets.get(ip);

  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 0, resetAt: now + WINDOW_MS };
    buckets.set(ip, bucket);
  }

  bucket.count += 1;

  if (bucket.count > MAX_REQUESTS) {
    return res.status(429).json({
      message: 'Demasiadas consultas. Espera unos minutos e intenta de nuevo.',
    });
  }

  return next();
};

module.exports = { assistantChatRateLimitMiddleware };
