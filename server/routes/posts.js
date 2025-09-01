const express = require('express');
const router = express.Router();
const postController = require('../controllers/post');
const { verify } = require('../auth');

router.get('/', postController.getPosts);
router.get('/:id', postController.getSinglePost);
router.post('/', verify, postController.createPost);
router.put('/:id', verify, postController.updatePost);
router.delete('/:id', verify, postController.deletePost);

module.exports = router;
