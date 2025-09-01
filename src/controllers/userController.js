import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import UserService from '../services/userService.js';

class UserController {
  // 사용자 등록
  async register(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: '입력 데이터가 유효하지 않습니다.',
          details: errors.array(),
        });
      }

      const { email, name, password } = req.body;
      
      const user = await UserService.createUser({ email, name, password });
      
      res.status(201).json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
        },
        message: '사용자가 성공적으로 등록되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 사용자 로그인
  async login(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: '입력 데이터가 유효하지 않습니다.',
          details: errors.array(),
        });
      }

      const { email, password } = req.body;
      
      const result = await UserService.authenticateUser(email, password);
      
      res.json({
        success: true,
        data: result,
        message: '로그인에 성공했습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 모든 사용자 조회
  async getAllUsers(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const users = await UserService.getAllUsers(parseInt(page), parseInt(limit));
      
      res.json({
        success: true,
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }

  // 특정 사용자 조회
  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(parseInt(id));
      
      res.json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  // 사용자 정보 수정
  async updateUser(req, res, next) {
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
      
      const user = await UserService.updateUser(parseInt(id), updateData);
      
      res.json({
        success: true,
        data: { user },
        message: '사용자 정보가 성공적으로 수정되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 사용자 삭제
  async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      await UserService.deleteUser(parseInt(id));
      
      res.json({
        success: true,
        message: '사용자가 성공적으로 삭제되었습니다.',
      });
    } catch (error) {
      next(error);
    }
  }

  // 현재 로그인한 사용자 정보 조회
  async getProfile(req, res, next) {
    try {
      const user = await UserService.getUserById(req.user.id);
      
      res.json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
