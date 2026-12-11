import express from 'express';
import {
  createPost,
  getAllPosts,
  getUserPosts,
  toggleLike,
  deletePost,
} from '../controllers/postController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllPosts);
router.get('/user/:userId', getUserPosts);
router.post('/', authMiddleware, createPost);
router.put('/:id/like', authMiddleware, toggleLike);
router.delete('/:id', authMiddleware, deletePost);

export default router;