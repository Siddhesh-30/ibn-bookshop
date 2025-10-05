const axios = require('axios');
const API = 'http://localhost:3000';


async function getByTitle(title) {
try {
const res = await axios.get(`${API}/books/title/${encodeURIComponent(title)}`);
console.log('Books by title:', res.data);
} catch (err) {
console.error(err.response ? err.response.data : err.message);
}
}


getByTitle('Alchemist');