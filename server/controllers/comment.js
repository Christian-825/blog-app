const Comment = require('../models/Comment');

exports.addComment = async (req, res, next) => {
  try {
    const comment = new Comment({
      postId: req.body.postId,
      content: req.body.content,
      author: req.user.id
    });
    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (comment.author.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    next(err);
  }
};
