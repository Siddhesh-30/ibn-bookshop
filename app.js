const express = require('express');
const bodyParser = require('body-parser');
const booksRouter = require('./routes/books');
const authRouter = require('./routes/auth');


const app = express();
app.use(bodyParser.json());


app.use('/books', booksRouter);
app.use('/auth', authRouter);


app.get('/', (req, res) => res.send('IBN Bookshop API running'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));