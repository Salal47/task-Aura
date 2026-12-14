const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();


router.post('/createBid/:job_ID', async (req, res) => {
  try {
    
    const catalystApp = catalyst.initialize(req);
    const userManagement = catalystApp.userManagement();
    const currentUser = await userManagement.getCurrentUser();
    console.log("User : " , currentUser);
    if(!currentUser || currentUser.role_details.role_name == "Worker"){
       return res.status(400).json({
        Error:"cannot Create the Job!"
       });
    }

    const table = catalystApp.datastore().table('180620000000022078');

    const bid = {
      job_id: req.body.Job_Title || "",
      worker_id: currentUser.user_id,
      Bid_Amount: req.body.Bid_Amount || 0,
      Status: 'Open'
    };

    const result = await table.insertRow(jobData);

    res.status(201).json({
      message: 'Job created successfully',
      data: bid 
    });



  } catch (err) {
    console.error('GetJobs error:', err);
    res.status(500).json({ error: err.message });
  }
});



router.put('/UpdateBIDStatus/:id', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);

    const table = catalystApp.datastore().table('180620000000022078');
    
    const bidId = req.params.id;

    const bidData = {
      ROWID: bidId,
      Status: req.body.Job_Status
    };

    const result = await table.updateRow(bidData);

    res.status(200).json({
      message: 'Bid updated successfully',
      data: result
    });

  } catch (err) {
    console.error('UpdateJob error:', err);

    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;
