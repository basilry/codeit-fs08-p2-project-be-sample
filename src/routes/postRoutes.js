import express from 'express';
import { body, query } from 'express-validator';
import postController from '../controllers/postController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// 게시글 생성 유효성 검사
const createPostValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('제목은 1-200자 사이여야 합니다.'),
  body('content')
    .optional()
    .trim()
    .isLength({ max: 10000 })
    .withMessage('내용은 최대 10,000자까지 가능합니다.'),
  body('published')
    .optional()
    .isBoolean()
    .withMessage('published는 boolean 값이어야 합니다.'),
];

// 게시글 수정 유효성 검사
const updatePostValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('제목은 1-200자 사이여야 합니다.'),
  body('content')
    .optional()
    .trim()
    .isLength({ max: 10000 })
    .withMessage('내용은 최대 10,000자까지 가능합니다.'),
  body('published')
    .optional()
    .isBoolean()
    .withMessage('published는 boolean 값이어야 합니다.'),
];

// 페이지네이션 유효성 검사
const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('페이지는 1 이상의 정수여야 합니다.'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('limit은 1-100 사이의 정수여야 합니다.'),
];

// 공개 라우트 (인증 불필요)
router.get('/', paginationValidation, postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.get('/user/:userId', paginationValidation, postController.getPostsByUser);

// 인증이 필요한 라우트
router.post('/', authenticate, createPostValidation, postController.createPost);
router.put('/:id', authenticate, updatePostValidation, postController.updatePost);
router.delete('/:id', authenticate, postController.deletePost);
router.patch('/:id/toggle-published', authenticate, postController.togglePublished);

export default router;
