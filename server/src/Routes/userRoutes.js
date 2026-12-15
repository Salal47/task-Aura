const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();

router.get('/GetUserByEmail', async (req, res) => {
  try {
    const user = await catalyst.initialize(req).userManagement().getCurrentUser();
    return res.json({ user_id: user.user_id, email: user.email_id });
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
});

router.get('/TestUser', async (req, res) => {
  try {
    const user = await catalyst.initialize(req).userManagement().getCurrentUser();
    return res.json({ user_id: user.user_id, email: user.email_id });
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
});

module.exports = router;
