const router = require("express").Router();
const axios = require("axios");
const db = require("../db");

router.post("/", async (req, res) => {
  const { mood } = req.body;

  const prompt = `Convert this mood into 3 movie genres only: ${mood}`;

  const gemini = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
    {
      contents: [{ parts: [{ text: prompt }] }]
    }
  );

  const genres =
    gemini.data.candidates[0].content.parts[0].text;

  db.run(
    "INSERT INTO history(mood, genres) VALUES (?,?)",
    [mood, genres]
  );

  res.json({ genres });
});

module.exports = router;
