import { PrismaClient } from '@prisma/client';

// Prisma 클라이언트 인스턴스 생성
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

// 데이터베이스 연결 테스트
export const connectDatabase = async () => {
  try {
    await prisma.$connect();
    console.log('✅ 데이터베이스에 성공적으로 연결되었습니다.');
  } catch (error) {
    console.error('❌ 데이터베이스 연결에 실패했습니다:', error);
    process.exit(1);
  }
};

// 애플리케이션 종료 시 연결 해제
export const disconnectDatabase = async () => {
  try {
    await prisma.$disconnect();
    console.log('✅ 데이터베이스 연결이 해제되었습니다.');
  } catch (error) {
    console.error('❌ 데이터베이스 연결 해제 중 오류가 발생했습니다:', error);
  }
};

// Graceful shutdown 처리
process.on('SIGINT', async () => {
  await disconnectDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await disconnectDatabase();
  process.exit(0);
});

export default prisma;
