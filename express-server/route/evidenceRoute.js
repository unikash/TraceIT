// REQUIRED SETUP (Add before router.post)

const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Multer upload handler
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25 MB limit
  fileFilter: (req, file, cb) => {
    const allowed = [
      'image/png',
      'image/jpeg',
      'application/pdf',
      'text/plain',
      'application/zip'
    ];
    allowed.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error('Unsupported file type'));
  }
});
router.post('/upload', upload.array('evidence', 10), (req, res) => {
  console.log('FILES RECEIVED:', req.files);  // 🔍 log files

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No files uploaded' });
  }

  res.status(200).json({
    message: 'Files uploaded successfully',
    files: req.files.map(file => ({
      filename: file.filename,
      size: file.size,
      path: file.path,
    }))
  });
});

module.exports = router;
