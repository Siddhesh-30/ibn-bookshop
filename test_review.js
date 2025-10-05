const axios = require("axios");

// Replace this with your actual token from login
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjVjMTRiMzY2LWQ3YTctNGMzYi04NTY0LTBkN2M5YzA4OGU3OCIsInVzZXJuYW1lIjoiYWxpY2UiLCJpYXQiOjE3NTk2NDc3MDMsImV4cCI6MTc1OTY1NDkwM30.hfjgeiqdliG_lSikeY6eomQTihapPaQsgFYgywBnGTo";

// Example ISBN for the book to review
const ISBN = "9780143127741";

async function addReview() {
  try {
    const response = await axios.put(
      `http://localhost:3000/books/review/${ISBN}`,
      { review: "This book changed my life!" },
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    console.log("Add/Modify Review:", response.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

async function deleteReview() {
  try {
    const response = await axios.delete(
      `http://localhost:3000/books/review/${ISBN}`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    console.log("Delete Review:", response.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

// Run the tasks sequentially
async function runTasks() {
  await addReview();    // Task 8
  await deleteReview(); // Task 9
}

runTasks();
