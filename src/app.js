const express = require("express");
const path = require("path");
const middlewares = require("./middlewares/cmsMiddlewares");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

middlewares(app);

module.exports = app;