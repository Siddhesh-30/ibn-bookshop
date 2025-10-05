const axios = require('axios');
const API = 'http://localhost:3000';


function getBookByISBN(isbn) {
return axios.get(`${API}/books/isbn/${isbn}`)
.then(res => console.log('Book by ISBN:', res.data))
.catch(err => console.error(err.response ? err.response.data : err.message));
}


// example usage
getBookByISBN('9780143127741');