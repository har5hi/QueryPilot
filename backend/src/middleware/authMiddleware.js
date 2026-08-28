import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    // Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Invalid token format",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

console.log(token);

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store user info for next controller
    req.user = decoded;

    // Continue
    next();

  } catch (error) {
  console.log(error);

  return res.status(401).json({
    success:false,
    message:"Invalid or expired token"
  });
}
};

export default authMiddleware;