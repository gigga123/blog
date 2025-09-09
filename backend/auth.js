const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.cookies.token || '';
  
  try {
    if (!token) {
      return res.status(401).json('Unauthorized');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json('Unauthorized');
  }
};

module.exports = auth;