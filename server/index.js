require('dotenv').config();
const express = require('express');
const jobRoutes = require('./src/Routes/jobRoutes.js');
const bidRoutes = require('./src/Routes/bidsRoutes.js');
const userRoutes = require('./src/Routes/userRoutes.js');
const fileRoutes = require('./src/Routes/filesRoutes.js');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.send('Sending Status Back!');
});
app.use('/files', fileRoutes);
app.use(jobRoutes);
app.use(bidRoutes);
app.use(userRoutes);

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.code === 'LIMIT_FILE_SIZE' || err.code === 'LIMIT_FILE_COUNT' ? 400 : 415;
  return res.status(status).json({ error: err.message || 'Request could not be processed.' });
});

const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 9000;
app.listen(port, () => console.log(`Listening on ${port}`));
