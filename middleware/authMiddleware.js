export const auth = (req, res, next) => {
  try {
    const token = req.headers["authorization"];

    if (token === "secret123") {
      next();
    } else {
      res.status(401).json({ message: "Unauthorized - Invalid token" });
    }
  } catch (error) {
    console.error("AuthMiddleware error:", error.message);
    res.status(500).json({ message: " Error during authorization" });
  }
};
