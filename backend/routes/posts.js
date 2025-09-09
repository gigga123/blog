const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const validation = require('../middleware/validation');

router.get('/', postController.getAllPosts);
router.get('/:slug', postController.getPostBySlug);
router.post('/', validation.validatePost, postController.createPost);
router.put('/:id', validation.validatePost, postController.updatePost);
router.delete('/:id', postController.deletePost);

module.exports = router;