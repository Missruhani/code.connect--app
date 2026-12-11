import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  // 1. Check if the request has an authorization header
  const authHeader = req.header('Authorization');
  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided, authorization denied.' });
  }

  // 2. Extract the token (Format is usually "Bearer [token]")
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Token format invalid, authorization denied.' });
  }

  try {
    // 3. Verify the token using your secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Attach the decoded user data to the request so the controller can use it
    req.user = decoded;
    
    // 5. Move on to the next function (the post controller)
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is invalid or expired.' });
  }
};

export default authMiddleware;