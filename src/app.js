const express = require("express");
const cors = require("cors");
const app = express();
const routes = require("../src/routes/router");

app.use(cors());
app.use(express.json());
app.use("/", routes);

module.exports = app;