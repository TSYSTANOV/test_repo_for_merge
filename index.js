const express = require("express");
const { startDB } = require("./db/main");
const app = express();

// startDB();
app.listen(5500, () => {
  console.log("Server works");
});
