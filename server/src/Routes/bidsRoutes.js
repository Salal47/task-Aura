const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();

const BID_TABLE_ID = '180620000000022078';

router.post('/createBid/:job_ID', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const currentUser = await catalystApp.userManagement().getCurrentUser();
    if (currentUser.role_details?.role_name !== 'Worker') {
      return res.status(403).json({ error: 'Only workers can place bids.' });
    }

    const amount = Number(req.body.Bid_Amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Bid_Amount must be a positive number.' });
    }

    const bid = {
      job_id: req.params.job_ID,
      worker_id: currentUser.user_id,
      Bid_Amount: amount,
      Status: 'Open',
    };
    const result = await catalystApp.datastore().table(BID_TABLE_ID).insertRow(bid);
    return res.status(201).json({ message: 'Bid created successfully', data: result });
  } catch (err) {
    console.error('CreateBid error:', err);
    return res.status(500).json({ error: err.message });
  }
});

router.put('/UpdateBIDStatus/:id', async (req, res) => {
  try {
    const status = req.body.Status;
    if (!['Open', 'Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Open, Accepted, or Rejected.' });
    }
    const catalystApp = catalyst.initialize(req);
    const currentUser = await catalystApp.userManagement().getCurrentUser();
    if (currentUser.role_details?.role_name === 'Worker') {
      return res.status(403).json({ error: 'Only customers can update bid status.' });
    }
    const result = await catalystApp.datastore().table(BID_TABLE_ID).updateRow({
      ROWID: req.params.id,
      Status: status,
    });
    return res.json({ message: 'Bid updated successfully', data: result });
  } catch (err) {
    console.error('UpdateBid error:', err);
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
