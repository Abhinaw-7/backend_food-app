const express = require('express');
const { connectToMongoDB } = require('./routes/connect');
const urlRoute = require('./routes/url');
const URL = require('./models/urls');
const app = express();
const port = 8001;

connectToMongoDB('mongodb://localhost:27017/short-url')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ Error connecting MongoDB:', err));

app.use(express.json());
app.use('/url', urlRoute);

// Redirect route: when user visits short URL
app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId; // ✅ FIXED: was shortid (wrong case)

  const entry = await URL.findOneAndUpdate(
    { shortId }, // ✅ FIXED: correct field name (not shortid)
    {
      $push: {
        visitHistory: { timestamp: Date.now() }, // ✅ FIXED: push into visitHistory array
      },
    }
  );

  if (!entry) return res.status(404).send('URL not found');

  // ✅ Redirect to original URL
  res.redirect(entry.redirectURL);
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
