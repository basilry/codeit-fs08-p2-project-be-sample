/**
 * 비동기 함수를 감싸서 에러를 자동으로 next()로 전달하는 헬퍼
 * @param {Function} fn - 비동기 함수
 * @returns {Function} Express 미들웨어 함수
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
