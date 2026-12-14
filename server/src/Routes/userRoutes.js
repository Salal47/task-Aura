const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();
const upload = multer({ dest: 'uploads/' });


router.get('/GetUserByEmail', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const table = catalystApp.datastore().table('180620000000022078'); // or your table name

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

router.get('/TestUser', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);

    const userManagement = catalystApp.userManagement();
    const currentUser = await userManagement.getCurrentUser();

    res.json({
      user_id: currentUser.user_id,
      email: currentUser.email_id
    });

  } catch (err) {
    res.status(401).json({
      error: err.message
    });
  }
});

router.post('/CreateUser',upload.single('avatar'), async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    let zcql = catalystApp.zcql();

    // get the details of the current user as a promise
    let userManagement = await app.userManagement(); 
    let userPromise = await userManagement.getCurrentUser();
    if(userPromise.email_id == null || !userPromise.user_id || userPromise.user_id == null){
        res.status(400).json({
            error: "UnAutherize User"
        });
    }

    //Construct the query to execute 
    // create a read stream for upload the object
    const file = fs.createReadStream("file_path");
    // call the upload method
    let key = `/${userPromise.user_id}/${req.file}`;
    const res = await bucket.putObject(key, file);
    let query = `INSERT into ShipmentData (Catalyst_User_ID, Full_Name, Email , Phone , City) VALUES (${userPromise.user_id}, ${req.body.username}, ${userPromise.email_id}, ${req.body.Phone}, ${req.body.city})`;
    let result = await zcql.executeZCQLQuery(query);
    console.log(result);
    res.status(200).json({
        data: result
    });
    
  } catch (err) {
    console.error('CreateJob error:', err);

    res.status(500).json({
      error: err.message
    });
  }
});


router.put('/AcceptBid/:id', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);

    const table = catalystApp.datastore().table('180620000000022078');

    const bidID = req.params.id;

    const BidData = {
      ROWID: bidID,
      Status: "Accepted"
    };

    const result = await table.updateRow(BidData);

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
