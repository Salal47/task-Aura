const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const jobRoutes = require('./routes/jobRoutes/jobRoutes.js');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.send('Sending Status Back!');
});

app.use(jobRoutes);

const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 9000;
app.listen(port, () => console.log(`Listening on ${port}`));