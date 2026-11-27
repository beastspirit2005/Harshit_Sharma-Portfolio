export function getHealth(_req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'harshit-portfolio-api',
    timestamp: new Date().toISOString(),
    environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'development',
  });
}
