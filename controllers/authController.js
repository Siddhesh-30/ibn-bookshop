const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');


// In-memory user store (for assignment; in production use DB)
const users = [];
const JWT_SECRET = 'change_this_secret_for_production';


exports.registerUser = async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'username and password required' });


const exists = users.find(u => u.username === username);
if (exists) return res.status(409).json({ message: 'User already exists' });


const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);
const user = { id: uuidv4(), username, password: hash };
users.push(user);
return res.status(201).json({ message: 'User registered', username: user.username });
};


exports.loginUser = async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'username and password required' });


const user = users.find(u => u.username === username);
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '2h' });
return res.json({ message: 'Login successful', token });
};


// Export users for tests (not for production)
exports._users = users;
exports._JWT_SECRET = JWT_SECRET;