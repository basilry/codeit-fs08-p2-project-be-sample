import { validationResult } from 'express-validator';
import PostService from '../services/postService.js';

class PostController {
  // 모든 게시글 조회
  async getAllPosts(req, res, next) {
    try {
      const { page = 1, limit = 10, published } = req.query;
      const posts = await PostService.getAllPosts(
        parseInt(page),
        parseInt(limit),
        published === 'true' ? true : published === 'false' ? false : undefined
      );
      
      res.json({
        success: true,
        data: posts,
      });
    } catch (error) {
      next(error);
    }
  }

  // 특정 게시글 조회
  async getPostById(req, res, next) {
    try {
      const { id } = req.params;
      const post = await PostService.getPostById(parseInt(id));
      
      res.json({
        success: true,
        data: { post },
      });
    } catch (error) {
      next(error);
    }
  }

  // 게시글 생성
  async createPost(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: '입력 데이터가 유효하지 않습니다.',
          details: errors.array(),
        });
      }

      const { title, content, published = false } = req.body;
      const authorId = req.user.id;
      
      const post = await PostService.createPost({
        title,
        content,
        published,
        authorId,
      });
      
      res.status(201).json({
        success: true,
        data: { post },
        message: '게시글이 성공적으로 생성되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 게시글 수정
  async updatePost(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: '입력 데이터가 유효하지 않습니다.',
          details: errors.array(),
        });
      }

      const { id } = req.params;
      const updateData = req.body;
      const userId = req.user.id;
      const userRole = req.user.role;
      
      const post = await PostService.updatePost(parseInt(id), updateData, userId, userRole);
      
      res.json({
        success: true,
        data: { post },
        message: '게시글이 성공적으로 수정되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 게시글 삭제
  async deletePost(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;
      
      await PostService.deletePost(parseInt(id), userId, userRole);
      
      res.json({
        success: true,
        message: '게시글이 성공적으로 삭제되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 사용자별 게시글 조회
  async getPostsByUser(req, res, next) {
    try {
      const { userId } = req.params;
      const { page = 1, limit = 10 } = req.query;
      
      const posts = await PostService.getPostsByUser(
        parseInt(userId),
        parseInt(page),
        parseInt(limit)
      );
      
      res.json({
        success: true,
        data: posts,
      });
    } catch (error) {
      next(error);
    }
  }

  // 게시글 게시/비공개 토글
  async togglePublished(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;
      
      const post = await PostService.togglePublished(parseInt(id), userId, userRole);
      
      res.json({
        success: true,
        data: { post },
        message: `게시글이 ${post.published ? '게시' : '비공개'}되었습니다.`,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new PostController();
