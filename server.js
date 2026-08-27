const express = require("express");
const cors = require("cors");
const movies = require("./movies");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Movie Search Backend is running!");
});
app.get("/api/movies", (req, res) => {
  res.json(movies);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

