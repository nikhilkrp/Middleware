// middleware/logger.js
export const logger = (req, res, next) => {
  try {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  } catch (error) {
    console.error("Logger error:", error.message);
    res.status(500).json({ message: "Internal logging error" });
  }
};
