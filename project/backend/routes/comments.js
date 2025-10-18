const express = require('express');
const router = express.Router({ mergeParams: true });
const auth = require('../middleware/auth');
const Comment = require('../models/Comment');

// POST /posts/:id/comments
router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    const comment = new Comment({ postId: req.params.id, userId: req.user.id, message });
    await comment.save();
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /posts/:id/comments
router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.id }).sort({ createdAt: -1 }).populate('userId', 'name');
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
