import jwt from 'jsonwebtoken';

const authMiddleware = (req,res,next) => {
    const authHeader = req.header.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: "No token" });
  }

  const token = authHeader.split('')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId  = decoded;

    if (!req.userId) {
        return res.status(401).json({ message: "Invalid token" });
    }

    next();
  } catch (error) {
    console.error('authMiddleware error:', error);
    return res.status(401).json({ message: "Invalid token" });
  }
}

export default authMiddleware;