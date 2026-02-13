const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/mood", require("./routes/mood"));
app.use("/api/movies", require("./routes/movies"));
app.use("/api/favourites", require("./routes/favourites"));
app.use("/api/history", require("./routes/history"));
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});


app.listen(5000, () =>
  console.log("Server running on http://localhost:5000 🚀")
);
