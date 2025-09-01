/**
 * 성공 응답 헬퍼
 * @param {Object} res - Express response 객체
 * @param {*} data - 응답 데이터
 * @param {string} message - 응답 메시지
 * @param {number} statusCode - HTTP 상태 코드
 */
export const successResponse = (res, data = null, message = '성공', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

/**
 * 에러 응답 헬퍼
 * @param {Object} res - Express response 객체
 * @param {string} message - 에러 메시지
 * @param {number} statusCode - HTTP 상태 코드
 * @param {*} details - 에러 상세 정보
 */
export const errorResponse = (res, message = '오류가 발생했습니다', statusCode = 500, details = null) => {
  return res.status(statusCode).json({
    success: false,
    error: message,
    ...(details && { details }),
    timestamp: new Date().toISOString(),
  });
};

/**
 * 페이지네이션 응답 헬퍼
 * @param {Object} res - Express response 객체
 * @param {Array} data - 데이터 배열
 * @param {Object} pagination - 페이지네이션 정보
 * @param {string} message - 응답 메시지
 */
export const paginatedResponse = (res, data, pagination, message = '조회 성공') => {
  return res.status(200).json({
    success: true,
    message,
    data,
    pagination,
    timestamp: new Date().toISOString(),
  });
};
