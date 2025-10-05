const jwt = require('jsonwebtoken');
const authController = require('../controllers/authController');
const JWT_SECRET = authController._JWT_SECRET;


module.exports = (req, res, next) => {
const authHeader = req.headers['authorization'];
if (!authHeader) return res.status(401).json({ message: 'No token' });


const token = authHeader.split(' ')[1];
if (!token) return res.status(401).json({ message: 'No token' });


try {
const payload = jwt.verify(token, JWT_SECRET);
req.user = { id: payload.id, username: payload.username };
next();
} catch (err) {
return res.status(403).json({ message: 'Invalid or expired token' });
}
};