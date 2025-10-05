const axios = require('axios');


const API = 'http://localhost:3000';


async function getAllBooks() {
try {
const res = await axios.get(`${API}/books`);
console.log('All books:', res.data);
} catch (err) {
console.error(err.response ? err.response.data : err.message);
}
}


// call it
getAllBooks();