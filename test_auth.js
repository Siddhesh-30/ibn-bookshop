const axios = require("axios");

async function registerAndLogin() {
  try {
    // Register
    let reg = await axios.post("http://localhost:3000/auth/register", {
      username: "alice",
      password: "password123"
    });
    console.log("Register:", reg.data);

    // Login
    let login = await axios.post("http://localhost:3000/auth/login", {
      username: "alice",
      password: "password123"
    });
    console.log("Login:", login.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

registerAndLogin();
