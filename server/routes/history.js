const router = require("express").Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.all("SELECT * FROM history", [], (err, rows) =>
    res.json(rows)
  );
});

module.exports = router;
