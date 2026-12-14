// Import Express
const express = require('express');
const path = require("path")
const app = express();
const PORT = 2030;

// Define a route
// GET ROUTE
app.get('/', (req, res) => {
    res.send(`Welcome to the home page`);
});

// Creating another page using the get ROUTE
app.get("/hack", (req, res) => {
    res.set("Content-Type", "text/html");
    // Browser can render HTML response
    res.status(200).send("<h1>I'm hacking the system.</h1>");
});

// Ditto but uses sendFile
app.get('/cat', (req, res) => {
    res.sendFile(path.join(__dirname, "static_files", "cat.gif"));
});

// Access files with localhost:2003/static/..
app.use(
    "/static",
    express.static(path.join(__dirname, "static_files"))
);

// Post Route
// Only accepts post requests. So cannot access by visitting manually (uses GET request by default)
app.post("/submit", (req, res) => {
    res.send("Form submitted.");
});

// Error Handling
// Middleware function can be used to catch errors
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send(`Something went wrong!`);
});

// Receiving data from client
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
