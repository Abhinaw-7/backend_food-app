const express = require('express');
const shortid = require('shortid');
const URL = require('../models/urls');

const router = express.Router();

// Create new short URL
router.post('/', async (req, res) => {
  const { redirectURL } = req.body;

  if (!redirectURL) {
    return res.status(400).json({ error: 'redirectURL is required' });
  }

  const shortId = shortid.generate();

  await URL.create({
    shortId,
    redirectURL,
    visitHistory: [],
  });

  return res.json({
    shortId,
    shortUrl: `http://localhost:8001/${shortId}`,
  });
});

module.exports = router;
