# Next.js Auth Template

Next.js 16 + Better Auth + Drizzle ORM + PostgreSQL 인증 템플릿

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Auth**: Better Auth (Google OAuth)
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS v4

## Getting Started

### 1. 환경 변수 설정

`.env` 파일 생성:

```env
# Better Auth
BETTER_AUTH_SECRET=your-secret-key  # openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# PostgreSQL
DATABASE_URL=postgresql://username:password@localhost:5432/your_database
```

### 2. Google OAuth 설정

1. [Google Cloud Console](https://console.cloud.google.com/apis/credentials) 접속
2. OAuth 2.0 클라이언트 ID 생성
3. 승인된 리디렉션 URI 추가:
   ```
   http://localhost:3000/api/auth/callback/google
   ```

### 3. 데이터베이스 설정

```bash
# 마이그레이션 생성
pnpm db:generate

# 마이그레이션 적용
pnpm db:migrate
```

### 4. 개발 서버 실행

```bash
pnpm dev
```

http://localhost:3000 접속

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | 개발 서버 실행 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm db:generate` | Drizzle 마이그레이션 생성 |
| `pnpm db:migrate` | 마이그레이션 적용 |
| `pnpm db:studio` | Drizzle Studio 실행 |

## Project Structure

```
├── app/
│   ├── api/auth/[...all]/route.ts  # Better Auth API
│   ├── dashboard/page.tsx          # 로그인 후 페이지
│   └── page.tsx                    # 홈 (로그인 버튼)
├── components/
│   ├── sign-in.tsx                 # Google 로그인 버튼
│   ├── sign-out.tsx                # 로그아웃 버튼
│   └── user-info.tsx               # 사용자 정보
├── lib/
│   ├── auth.ts                     # Better Auth 설정
│   ├── auth-client.ts              # 클라이언트 auth
│   ├── db.ts                       # Drizzle 연결
│   └── schema.ts                   # DB 스키마
└── drizzle/                        # 마이그레이션 파일
```
