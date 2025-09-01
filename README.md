# Express + Prisma MVC 백엔드 프로젝트

Express.js와 Prisma ORM을 사용한 MVC 패턴 기반의 백엔드 API 서버입니다.

## 🚀 기술 스택

- **Node.js** - JavaScript 런타임
- **Express.js** - 웹 프레임워크
- **Prisma** - ORM (Object-Relational Mapping)
- **PostgreSQL** - 데이터베이스
- **JWT** - 인증
- **bcryptjs** - 비밀번호 해싱
- **Jest** - 테스트 프레임워크

## 📁 프로젝트 구조

```
├── src/
│   ├── controllers/          # 컨트롤러 (요청 처리)
│   │   ├── userController.js
│   │   └── postController.js
│   ├── services/             # 서비스 (비즈니스 로직)
│   │   ├── userService.js
│   │   └── postService.js
│   ├── routes/               # 라우터 (엔드포인트 정의)
│   │   ├── userRoutes.js
│   │   └── postRoutes.js
│   ├── middleware/           # 미들웨어
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── config/               # 설정 파일
│   │   └── database.js
│   ├── utils/                # 유틸리티 함수
│   │   ├── responseHelper.js
│   │   └── asyncHandler.js
│   └── app.js               # Express 애플리케이션 진입점
├── prisma/
│   ├── schema.prisma        # Prisma 스키마
│   └── seed.js              # 데이터 시딩
├── tests/                   # 테스트 파일
├── public/                  # 정적 파일
└── package.json
```

## 🛠️ 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`env.example` 파일을 `.env`로 복사하고 필요한 값들을 설정하세요.

```bash
cp env.example .env
```

`.env` 파일 예시:
```env
NODE_ENV=development
PORT=3000
DATABASE_URL="postgresql://username:password@localhost:5432/database_name?schema=public"
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
```

### 3. 데이터베이스 설정

```bash
# Prisma 클라이언트 생성
npm run prisma:generate

# 데이터베이스 스키마 적용
npm run prisma:push

# 샘플 데이터 삽입 (선택사항)
npm run prisma:seed
```

### 4. 서버 실행

#### 개발 환경
```bash
npm run dev
```

#### 프로덕션 환경
```bash
npm start
```

## 📚 API 엔드포인트

### 사용자 관련 API

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/users/register` | 사용자 등록 | ❌ |
| POST | `/api/users/login` | 사용자 로그인 | ❌ |
| GET | `/api/users/profile` | 프로필 조회 | ✅ |
| GET | `/api/users` | 모든 사용자 조회 | ✅ (Admin) |
| GET | `/api/users/:id` | 특정 사용자 조회 | ✅ (Admin) |
| PUT | `/api/users/:id` | 사용자 정보 수정 | ✅ (Admin) |
| DELETE | `/api/users/:id` | 사용자 삭제 | ✅ (Admin) |

### 게시글 관련 API

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts` | 모든 게시글 조회 | ❌ |
| GET | `/api/posts/:id` | 특정 게시글 조회 | ❌ |
| GET | `/api/posts/user/:userId` | 사용자별 게시글 조회 | ❌ |
| POST | `/api/posts` | 게시글 생성 | ✅ |
| PUT | `/api/posts/:id` | 게시글 수정 | ✅ |
| DELETE | `/api/posts/:id` | 게시글 삭제 | ✅ |
| PATCH | `/api/posts/:id/toggle-published` | 게시글 공개/비공개 토글 | ✅ |

## 🔐 인증

JWT(JSON Web Token)를 사용한 Bearer 토큰 인증을 구현했습니다.

```bash
# 요청 헤더에 토큰 포함
Authorization: Bearer <your-jwt-token>
```

## 🧪 테스트

```bash
# 테스트 실행
npm test

# 테스트 커버리지 확인
npm run test:coverage
```

## 📝 Prisma 관련 명령어

```bash
# Prisma Studio 실행 (데이터베이스 GUI)
npm run prisma:studio

# 데이터베이스 초기화
npm run prisma:reset

# 스키마 변경 사항 적용
npm run prisma:push

# 마이그레이션 생성 및 적용
npx prisma migrate dev --name <migration-name>
```

## 🚦 헬스 체크

서버 상태 확인:
```
GET /health
```

응답 예시:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

## 📋 주요 특징

- ✅ MVC 패턴 구조
- ✅ JWT 기반 인증 시스템
- ✅ Role 기반 권한 관리
- ✅ 입력 데이터 유효성 검사
- ✅ 에러 핸들링
- ✅ Rate Limiting
- ✅ CORS 설정
- ✅ 보안 헤더 설정
- ✅ 페이지네이션
- ✅ 환경별 설정 관리
- ✅ 로깅 시스템

## 🤝 기여하기

1. 이 저장소를 포크합니다
2. 새 기능 브랜치를 생성합니다 (`git checkout -b feature/새기능`)
3. 변경사항을 커밋합니다 (`git commit -am '새 기능 추가'`)
4. 브랜치에 푸시합니다 (`git push origin feature/새기능`)
5. Pull Request를 생성합니다

## 📄 라이센스

MIT License
