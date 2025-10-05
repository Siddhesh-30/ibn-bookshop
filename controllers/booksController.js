const fs = require('fs');
const path = require('path');


function readBooks() {
const data = fs.readFileSync(path.join(__dirname, '..', 'data', 'books.json'), 'utf8');
return JSON.parse(data);
}


function writeBooks(books) {
fs.writeFileSync(path.join(__dirname, '..', 'data', 'books.json'), JSON.stringify(books, null, 2));
}


exports.getAllBooks = (req, res) => {
const books = readBooks();
res.json(books);
};


exports.getBookByISBN = (req, res) => {
const isbn = req.params.isbn;
const books = readBooks();
const book = books.find(b => b.isbn === isbn);
if (!book) return res.status(404).json({ message: 'Book not found' });
res.json(book);
};


exports.getBooksByAuthor = (req, res) => {
const author = req.params.author.toLowerCase();
const books = readBooks();
const found = books.filter(b => b.author.toLowerCase().includes(author));
res.json(found);
};


exports.getBooksByTitle = (req, res) => {
const title = req.params.title.toLowerCase();
const books = readBooks();
const found = books.filter(b => b.title.toLowerCase().includes(title));
res.json(found);
};


exports.getBookReview = (req, res) => {
const isbn = req.params.isbn;
const books = readBooks();
const book = books.find(b => b.isbn === isbn);
if (!book) return res.status(404).json({ message: 'Book not found' });
res.json(book.reviews || {});
};


// Registered user functions
exports.addOrModifyReview = (req, res) => {
const isbn = req.params.isbn;
const { review } = req.body;
const username = req.user.username; // from auth middleware


if (!review) return res.status(400).json({ message: 'review text required' });


const books = readBooks();
const book = books.find(b => b.isbn === isbn);
if (!book) return res.status(404).json({ message: 'Book not found' });


if (!book.reviews) book.reviews = {};
book.reviews[username] = review;
writeBooks(books);
res.json({ message: 'Review added/modified', reviews: book.reviews });
};


exports.deleteReview = (req, res) => {
const isbn = req.params.isbn;
const username = req.user.username;
const books = readBooks();
const book = books.find(b => b.isbn === isbn);
if (!book) return res.status(404).json({ message: 'Book not found' });
if (!book.reviews || !book.reviews[username]) return res.status(404).json({ message: 'Review by this user not found' });


delete book.reviews[username];
writeBooks(books);
res.json({ message: 'Review deleted', reviews: book.reviews });
};