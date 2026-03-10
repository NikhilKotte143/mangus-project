const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const db = require('../config/db');
const { protect } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Upload image
router.post('/upload', protect, upload.single('image'), async (req, res) => {
  const fileName = req.body.file_name || req.file.originalname;
  await db.query('INSERT INTO images (file_name, original_name, file_path) VALUES (?,?,?)',
    [fileName, req.file.originalname, req.file.filename]);
  res.json({ message: 'Uploaded', filename: req.file.filename });
});

// Get all images
router.get('/', protect, async (req, res) => {
  const [rows] = await db.query('SELECT * FROM images ORDER BY id DESC');
  res.json(rows);
});

// Delete image
router.delete('/:id', protect, async (req, res) => {
  const [rows] = await db.query('SELECT * FROM images WHERE id=?', [req.params.id]);
  if (rows.length) {
    const fs = require('fs');
    const filePath = path.join(__dirname, '../uploads', rows[0].file_path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await db.query('DELETE FROM images WHERE id=?', [req.params.id]);
  }
  res.json({ message: 'Deleted' });
});

module.exports = router;