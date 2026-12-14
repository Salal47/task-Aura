const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();


router.get('/GetJobs', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const table = catalystApp.datastore().table('180620000000021700'); // or your table name
    let zcql = catalystApp.zcql();
    const nextToken = req.query.nextToken; // optional, for pagination
    const options = { maxRows: 10 };
    if (nextToken) options.nextToken = nextToken;
    let test = await zcql.executeZCQLQuery(
      `SELECT * FROM Bids`
    );

    console.log("ALL BIDS TABLE:", JSON.stringify(test, null, 2));

    const { data, next_token, more_records } = await table.getPagedRows(options);
    console.log("Data");
    let data2 = await Promise.all(data.map(async (d)=>{
        console.log("ROW IDS : " , d.ROWID);
        let Bids  =  await zcql.executeZCQLQuery(`Select * From Bids where job_id='${d.ROWID}'`)
        console.log("ALL - Bids: " , Bids);
        d["All_Bids"] = Bids;
        return d; 
    }))

    res.json({ data2, next_token, more_records });
  } catch (err) {
    console.error('GetJobs error:', err);
    res.status(500).json({ error: err.message });
  }
});



router.post('/CreateJob', async (req, res) => {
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

    const table = catalystApp.datastore().table('180620000000021700');

    const jobData = {
      Customer_id: currentUser.user_id,
      Job_Title: req.body.Job_Title || "",
      Description: req.body.Description || "",
      Location: req.body.Location || "",
      Budget: req.body.Budget || "",
      Job_Status: 'Open'
    };

    const result = await table.insertRow(jobData);

    res.status(201).json({
      message: 'Job created successfully',
      data: result
    });

  } catch (err) {
    console.error('CreateJob error:', err);

    res.status(500).json({
      error: err.message
    });
  }
});

router.put('/UpdateJobStatus/:id', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);

    const table = catalystApp.datastore().table('180620000000021700');
    
    const jobId = req.params.id;

    const jobData = {
      ROWID: jobId,
      Status: req.body.Job_Status
    };

    const result = await table.updateRow(jobData);

    res.status(200).json({
      message: 'Job updated successfully',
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
