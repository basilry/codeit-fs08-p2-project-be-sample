import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 데이터 시딩을 시작합니다...');

  // 기존 데이터 정리
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // 관리자 사용자 생성
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: '관리자',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  // 일반 사용자 생성
  const userPassword = await bcrypt.hash('user123', 12);
  
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      name: '일반 사용자',
      password: userPassword,
      role: 'USER',
    },
  });

  // 샘플 게시글 생성
  await prisma.post.createMany({
    data: [
      {
        title: '첫 번째 게시글',
        content: '이것은 첫 번째 게시글의 내용입니다.',
        published: true,
        authorId: admin.id,
      },
      {
        title: '두 번째 게시글',
        content: '이것은 두 번째 게시글의 내용입니다.',
        published: false,
        authorId: user.id,
      },
      {
        title: '세 번째 게시글',
        content: '이것은 세 번째 게시글의 내용입니다.',
        published: true,
        authorId: user.id,
      },
    ],
  });

  console.log('✅ 데이터 시딩이 완료되었습니다!');
}

main()
  .catch((e) => {
    console.error('❌ 시딩 중 오류가 발생했습니다:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
