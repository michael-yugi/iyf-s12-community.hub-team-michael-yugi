import express from 'express';
import { body, validationResult } from 'express-validator';
import { getCommentsByPost, createComment } from '../controllers/commentController.js';

const router = express.Router();

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const commentValidation = [
  body('content').trim().notEmpty().withMessage('Comment content is required').isLength({ max: 1000 }).withMessage('Comment must be under 1000 characters'),
];

// Support both: /api/comments/:postId and /api/posts/:postId/comments (frontend uses first)
router.get('/:postId', getCommentsByPost);
router.post('/:postId', commentValidation, validateRequest, createComment);

export default router;
