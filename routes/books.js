const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const authMiddleware = require('../middleware/authMiddleware');


// General user endpoints
router.get('/', booksController.getAllBooks); // Task 1
router.get('/isbn/:isbn', booksController.getBookByISBN); // Task 2
router.get('/author/:author', booksController.getBooksByAuthor); // Task 3
router.get('/title/:title', booksController.getBooksByTitle); // Task 4
router.get('/review/:isbn', booksController.getBookReview); // Task 5


// Registered user endpoints (need token)
router.put('/review/:isbn', authMiddleware, booksController.addOrModifyReview); // Task 8
router.delete('/review/:isbn', authMiddleware, booksController.deleteReview); // Task 9


module.exports = router;