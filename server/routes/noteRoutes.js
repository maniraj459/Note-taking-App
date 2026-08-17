const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { requireAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Protect all note routes with requireAuth
router.use(requireAuth);

router.post('/', upload.single('attachment'), noteController.createNote);
router.get('/', noteController.getNotes);
router.get('/:id', noteController.getNoteById);
router.put('/:id', upload.single('attachment'), noteController.updateNote);
router.delete('/:id', noteController.deleteNote);

module.exports = router;
