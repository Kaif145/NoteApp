const express = require('express');
const noteController = require('../controllers/noteController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', noteController.getAllNotes);
router.get('/new', noteController.getNoteForm);
router.post('/', noteController.createNote);
router.get('/:id', noteController.getNote);
router.post('/:id', noteController.updateNote);
router.get('/:id/delete', noteController.deleteNote);
router.post('/:id/pin', noteController.togglePin);

module.exports = router;
