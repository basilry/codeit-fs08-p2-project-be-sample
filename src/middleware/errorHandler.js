export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error('❌ 오류 발생:', err);

  // Prisma 오류 처리
  if (err.code === 'P2002') {
    const message = '중복된 데이터입니다.';
    error = { message, statusCode: 400 };
  }

  if (err.code === 'P2025') {
    const message = '요청한 데이터를 찾을 수 없습니다.';
    error = { message, statusCode: 404 };
  }

  // Validation 오류
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(error => error.message).join(', ');
    error = { message, statusCode: 400 };
  }

  // JWT 오류
  if (err.name === 'JsonWebTokenError') {
    const message = '유효하지 않은 토큰입니다.';
    error = { message, statusCode: 401 };
  }

  if (err.name === 'TokenExpiredError') {
    const message = '토큰이 만료되었습니다.';
    error = { message, statusCode: 401 };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || '서버 내부 오류가 발생했습니다.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
