const catalyst = require('zcatalyst-sdk-node');
const express = require('express');
const router = express.Router();

const JOBS_TABLE = '180620000000021700';

// Loads the job and confirms the key really belongs to it.
// Returns null after sending an error response.
async function loadFile(req, res) {
  const { jobId, key } = req.query;
  if (!/^\d+$/.test(jobId || '') || !key) {
    res.status(400).json({ error: 'jobId and key are required.' });
    return null;
  }

  const userApp = catalyst.initialize(req); // acts as the signed-in user
  const user = await userApp.userManagement().getCurrentUser();
  if (!user) {
    res.status(401).json({ error: 'Please sign in.' });
    return null;
  }

  const table = userApp.datastore().table(JOBS_TABLE);
  const job = await table.getRow(jobId);
  const resources = JSON.parse(job?.resources || '[]');
  const file = resources.find((r) => r.key === key);
  if (!file) {
    res.status(404).json({ error: 'File not found on this job.' });
    return null;
  }

  const isOwner =
    user.role_details?.role_name !== 'Worker' &&
    String(job.Customer_id) === String(user.user_id);

  return { table, jobId, resources, file, isOwner };
}

// Presigning and deleting need admin scope.
function getBucket(req) {
  const name = process.env.STRATUS_BUCKET_NAME;
  if (!name) throw new Error('STRATUS_BUCKET_NAME is not configured.');
  return catalyst.initialize(req, { scope: 'admin' }).stratus().bucket(name);
}

// GET /files/preview?jobId=...&key=...   (any signed-in user)
router.get('/preview', async (req, res) => {
  try {
    console.log("Hitted Preview ||");
    const found = await loadFile(req, res);
    if (!found) return;
    const { file, isOwner } = found;

    const signed = await getBucket(req).generatePreSignedUrl(file.key, 'GET', {
      expiryIn: 300,
    });

    res.set('Cache-Control', 'no-store');
    res.json({ url: signed.signature, name: file.name, type: file.type, canDelete: isOwner });
  } catch (err) {
    console.error('Preview error:', err);
    res.status(500).json({ error: 'Could not preview the file.' });
  }
});

// DELETE /files?jobId=...&key=...   (owning customer only)
router.delete('/', async (req, res) => {
  try {
    const found = await loadFile(req, res);
    if (!found) return;
    const { table, jobId, resources, file, isOwner } = found;
    if (!isOwner) return res.status(403).json({ error: 'Only the job owner can delete files.' });

    const bucket = getBucket(req);
    const remaining = resources.filter((r) => r.key !== file.key);

    // Row first: a failed object delete leaves an unused file, not a broken link.
    await table.updateRow({ ROWID: jobId, resources: JSON.stringify(remaining) });
    await bucket.deleteObject(file.key);

    res.json({ message: 'File deleted', resources: remaining });
  } catch (err) {
    console.error('Delete file error:', err);
    res.status(500).json({ error: 'Could not delete the file.' });
  }
});

module.exports = router;