const axios = require('axios');
const API = 'http://localhost:3000';


async function getByAuthor(author) {
try {
const res = await axios.get(`${API}/books/author/${encodeURIComponent(author)}`);
console.log('Books by author:', res.data);
} catch (err) {
console.error(err.response ? err.response.data : err.message);
}
}


getByAuthor('Paulo');