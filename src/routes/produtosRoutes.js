const express = require("express");
const router = express.Router();
const produtoRoutes = require("./router");

router.use("/api/produtos", produtoRoutes);

module.exports = router;
