const router = require("express").Router();
const axios = require("axios");

router.get("/:query", async (req, res) => {
  const result = await axios.get(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        api_key: process.env.TMDB_KEY,
        query: req.params.query
      }
    }
  );

  res.json(result.data.results);
});

module.exports = router;
