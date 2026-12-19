/*
const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());
app.use("/api", userRoutes);

module.exports = app;
*/

/*
Another Example:
const express = require("express");
const app = express();

This is the middleware.
app.use(express.json());

Route defined for the root path.
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

Exporting the App.
module.exports = app;
*/