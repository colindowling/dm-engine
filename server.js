const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));

// ── DataForSEO proxy ──────────────────────────────────────────
// Forwards any /api/dataforseo/* call to api.dataforseo.com
// Auth header comes from the browser (never stored server-side)
app.all('/api/dataforseo/*', async (req, res) => {
  const endpoint = req.params[0];
  const url = `https://api.dataforseo.com/v3/${endpoint}`;

  try {
    const response = await fetch(url, {
      method: req.method,
      headers: {
        'Authorization': req.headers['authorization'] || '',
        'Content-Type': 'application/json',
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Apify proxy ───────────────────────────────────────────────
// Forwards any /api/apify/* call to api.apify.com
app.all('/api/apify/*', async (req, res) => {
  const endpoint = req.params[0];
  const qs = new URLSearchParams(req.query).toString();
  const url = `https://api.apify.com/v2/${endpoint}${qs ? '?' + qs : ''}`;

  try {
    const response = await fetch(url, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': req.headers['authorization'] || '',
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
    });

    // Apify run-sync can take a while — stream the response
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Serve app ─────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Dark Matter Research Engine running on port ${PORT}`);
});
