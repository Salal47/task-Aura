const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const multer = require('multer');
const { randomUUID } = require('crypto');
const { Readable } = require('stream');
const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, done) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm', 'application/pdf' ,  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-powerpoint'];
    console.log("type : " ,file.mimetype);
    if (!allowed.includes(file.mimetype)) return done(new Error('Only images, MP4/WebM videos, and PDF files are allowed.'));
    done(null, true);
  },
});


router.get('/GetJobs', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const table = catalystApp.datastore().table('180620000000021700'); // or your table name
    let zcql = catalystApp.zcql();
    const nextToken = req.query.nextToken; // optional, for pagination
    const options = { maxRows: 10 };
    if (nextToken) options.nextToken = nextToken;
    const { data, next_token, more_records } = await table.getPagedRows(options);
    const data2 = await Promise.all(data.map(async (job) => {
      const bids = await zcql.executeZCQLQuery(
        `SELECT * FROM Bids WHERE job_id = '${String(job.ROWID).replace(/'/g, "''")}'`
      );
      return { ...job, All_Bids: bids.map((row) => row.Bids || row) };
    }));

    res.json({ data2, next_token, more_records });
  } catch (err) {
    console.error('GetJobs error:', err);
    res.status(500).json({ error: err.message });
  }
});

// "2026-12-09T02:03" -> "2026-12-09 02:03:00"
const toCatalystDateTime = (v) => {
  if (!v) return null;
  const s = String(v).trim().replace('T', ' ');
  return s.length === 16 ? `${s}:00` : s;
};

router.post('/CreateJob', upload.array('resources', 5), async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    console.log('origin:', req.headers.origin);
    console.log('auth header:', req.headers.authorization ? req.headers.authorization.slice(0, 15) + '…' : 'MISSING');
    console.log('cookie present:', !!req.headers.cookie);
    const userManagement = catalystApp.userManagement();
    const currentUser = await userManagement.getCurrentUser();
    console.log("User : " , currentUser);

    if (!currentUser || currentUser.role_details?.role_name === "Worker") {
       return res.status(403).json({ error: "Only customers can create jobs." });
    }

    const table = catalystApp.datastore().table('180620000000021700');

    const files = req.files || [];
    const resources = [];
    if (files.length > 0) {
      const bucketName = process.env.STRATUS_BUCKET_NAME;
      if (!bucketName) return res.status(500).json({ error: 'Appsail STRATUS_BUCKET_NAME is not configured.' });
      const bucket = catalystApp.stratus().bucket(bucketName);
      for (const file of files) {
        const safeName = file.originalname.normalize('NFKD').replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100) || 'attachment';
        const key = `jobs/${randomUUID()}-${safeName}`;
        await bucket.putObject(key, Readable.from([file.buffer]), { contentType: file.mimetype });
        resources.push({ key, name: file.originalname, type: file.mimetype, size: file.size });
      }
    }

    const jobData = {
      Customer_id: currentUser.user_id,
      Job_Title: req.body.Job_Title || "",
      Description: req.body.Description || "",
      Location: req.body.Location || "",
      Budget: Number(req.body.Budget) || 0,
      Status: 'open',
      resources: JSON.stringify(resources),
      StartTime:toCatalystDateTime(req.body.StartTime),
      Skill:req.body.Skill || "",
      Duration_Hours:req.body.Duration_Hours || 0
    };

    for (const [k, v] of Object.entries(jobData)) {
      console.log(k, typeof v, String(v).length);
    }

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
    const currentUser = await catalystApp.userManagement().getCurrentUser();
    if (currentUser.role_details?.role_name === 'Worker') {
      return res.status(403).json({ error: 'Only customers can update job status.' });
    }

    const table = catalystApp.datastore().table('180620000000021700');
    
    const jobId = req.params.id;

    const status = req.body.Job_Status;
    if (!['Open', 'Closed'].includes(status)) {
      return res.status(400).json({ error: 'Job_Status must be Open or Closed.' });
    }

    const jobData = {
      ROWID: jobId,
      Status: status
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
