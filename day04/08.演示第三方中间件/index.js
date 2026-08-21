const express = require("express");
const app = express();

const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: false }));
// app.use(express.urlencoded({ extended: false }));

app.post("/user", (req, res) => {
  console.log(req.body);
  res.send("POST request to the /user endpoint");
});

app.listen(80, () => {
  console.log("Server is running at http://localhost");
});
