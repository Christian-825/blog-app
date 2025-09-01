const express = require('express');
const router = express.Router();
const  commentController = require('../controllers/comment');
const { verify, verifyAdmin } = require('../auth');

router.post('/', verify, verifyAdmin, commentController.addComment);
router.delete('/:id', verify, verifyAdmin, commentController.deleteComment);

module.exports = router;
