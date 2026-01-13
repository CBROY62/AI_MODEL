const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'No token provided', 
        message: 'Authentication required' 
      });
    }

    // Extract token
    const token = authHeader.substring(7);

    // Use default secret if not provided in env
    const secret = process.env.JWT_SECRET || 'default_secret_key_for_testing_only_change_in_production';

    // Verify token
    const decoded = jwt.verify(token, secret);

    // Get user from token
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid token', 
        message: 'User not found' 
      });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        error: 'Invalid token', 
        message: 'Token is malformed' 
      });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Token expired', 
        message: 'Please login again' 
      });
    }
    res.status(500).json({ 
      error: 'Authentication error', 
      message: error.message 
    });
  }
};

module.exports = authMiddleware;
