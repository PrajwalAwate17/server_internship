const express = require("express");
const app = express();
const PORT = 3000;

// Route: Home
app.get("/", (req, res) => {
  res.send("Hello! Welcome to the Home Page");
});

// Route: About
app.get("/about", (req, res) => {
  res.send("This is the About Page");
});

// Route: Contact
app.get("/contact", (req, res) => {
  res.send("You can contact us at hello@example.com");
});

// Route: Any other
app.get("*", (req, res) => {
  res.send("404 Not Found");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});