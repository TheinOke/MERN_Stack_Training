const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authHeader = req.get('Authorization');

  // Headers usually look like: "Bearer <token>"
  if (authHeader && authHeader.startsWith('Bearer')) {
    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      req.user = decoded; // Add user data to the request object
      next();
    } catch (err) {
      res.status(401).json({ message: 'Token is invalid or expired' });
      err.statusCode =401;
      err.message = 'Token is invalid or expired';
      next(err);
    }
  } else {
    res.status(401).json({ message: 'No token provided' });
  }
};

module.exports = protect