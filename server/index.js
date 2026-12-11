const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.send('Sending Status Back!');
});

app.get('/GetJobs', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const table = catalystApp.datastore().table('180620000000021700'); // or your table name

    const nextToken = req.query.nextToken; // optional, for pagination
    const options = { maxRows: 100 };
    if (nextToken) options.nextToken = nextToken;

    const { data, next_token, more_records } = await table.getPagedRows(options);

    res.json({ data, next_token, more_records });
  } catch (err) {
    console.error('GetJobs error:', err);
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 9000;
app.listen(port, () => console.log(`Listening on ${port}`));