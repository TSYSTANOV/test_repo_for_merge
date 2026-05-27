const express = require("express");
const { startDB } = require("./db/main");
const app = express();

const a = 200;
for (let i = 0; i < a; i++) {
  console.log(200);
}

// startDB();
app.listen(5500, () => {
  console.log("Server works");
});
