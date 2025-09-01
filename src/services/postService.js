import prisma from '../config/database.js';

class PostService {
  // 모든 게시글 조회
  async getAllPosts(page = 1, limit = 10, published) {
    const skip = (page - 1) * limit;
    
    const where = published !== undefined ? { published } : {};

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        skip,
        take: limit,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.post.count({ where }),
    ]);

    return {
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit,
      },
    };
  }

  // ID로 게시글 조회
  async getPostById(id) {
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!post) {
      const error = new Error('게시글을 찾을 수 없습니다.');
      error.statusCode = 404;
      throw error;
    }

    return post;
  }

  // 게시글 생성
  async createPost({ title, content, published = false, authorId }) {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published,
        authorId,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return post;
  }

  // 게시글 수정
  async updatePost(id, updateData, userId, userRole) {
    // 게시글 존재 확인
    const existingPost = await this.getPostById(id);

    // 권한 확인 (작성자 또는 관리자만 수정 가능)
    if (existingPost.authorId !== userId && userRole !== 'ADMIN') {
      const error = new Error('게시글을 수정할 권한이 없습니다.');
      error.statusCode = 403;
      throw error;
    }

    const post = await prisma.post.update({
      where: { id },
      data: updateData,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return post;
  }

  // 게시글 삭제
  async deletePost(id, userId, userRole) {
    // 게시글 존재 확인
    const existingPost = await this.getPostById(id);

    // 권한 확인 (작성자 또는 관리자만 삭제 가능)
    if (existingPost.authorId !== userId && userRole !== 'ADMIN') {
      const error = new Error('게시글을 삭제할 권한이 없습니다.');
      error.statusCode = 403;
      throw error;
    }

    await prisma.post.delete({
      where: { id },
    });

    return true;
  }

  // 사용자별 게시글 조회
  async getPostsByUser(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { authorId: userId },
        skip,
        take: limit,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.post.count({
        where: { authorId: userId },
      }),
    ]);

    return {
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit,
      },
    };
  }

  // 게시글 게시/비공개 토글
  async togglePublished(id, userId, userRole) {
    // 게시글 존재 확인
    const existingPost = await this.getPostById(id);

    // 권한 확인 (작성자 또는 관리자만 수정 가능)
    if (existingPost.authorId !== userId && userRole !== 'ADMIN') {
      const error = new Error('게시글을 수정할 권한이 없습니다.');
      error.statusCode = 403;
      throw error;
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        published: !existingPost.published,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return post;
  }

  // 게시글 검색
  async searchPosts(query, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: {
          OR: [
            {
              title: {
                contains: query,
                mode: 'insensitive',
              },
            },
            {
              content: {
                contains: query,
                mode: 'insensitive',
              },
            },
          ],
          published: true,
        },
        skip,
        take: limit,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.post.count({
        where: {
          OR: [
            {
              title: {
                contains: query,
                mode: 'insensitive',
              },
            },
            {
              content: {
                contains: query,
                mode: 'insensitive',
              },
            },
          ],
          published: true,
        },
      }),
    ]);

    return {
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit,
      },
      query,
    };
  }
}

export default new PostService();
