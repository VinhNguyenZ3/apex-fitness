# APEX Fitness — Tài liệu dự án

## Mục lục

1. [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
2. [Cài đặt & Chạy dự án](#cài-đặt--chạy-dự-án)
3. [Cấu hình biến môi trường](#cấu-hình-biến-môi-trường)
4. [Lệnh Database](#lệnh-database)
5. [Tài khoản mặc định](#tài-khoản-mặc-định)
6. [Tính năng hiện có](#tính-năng-hiện-có)
7. [Cấu trúc dự án](#cấu-trúc-dự-án)
8. [API Endpoints](#api-endpoints)

---

## Yêu cầu hệ thống

| Công cụ | Phiên bản tối thiểu |
|---|---|
| Node.js | v18+ |
| PostgreSQL | v14+ |
| npm / pnpm | bất kỳ |

---

## Cài đặt & Chạy dự án

### Bước 1 — Clone và cài dependencies

```bash
cd apex-fitness
npm install
```

### Bước 2 — Cấu hình biến môi trường

Sao chép file `.env` (đã có sẵn) và điền các giá trị cần thiết (xem mục [Cấu hình biến môi trường](#cấu-hình-biến-môi-trường)).

### Bước 3 — Tạo database và seed dữ liệu mẫu

Đảm bảo PostgreSQL đang chạy, sau đó:

```bash
# Tạo bảng + seed dữ liệu một lệnh duy nhất
npm run db:setup
```

Hoặc từng bước:

```bash
# Tạo bảng từ Prisma schema
npm run db:push

# Seed dữ liệu mẫu (admin, user, 12 workouts, 8 logs)
npm run db:seed
```

### Bước 4 — Chạy dev server

```bash
npm run dev
```

Ứng dụng chạy tại: **http://localhost:3000**

> Lưu ý: Nếu port 3000 bị chiếm, Next.js tự động chuyển sang port tiếp theo (3001, 3002...). Cập nhật `AUTH_URL` trong `.env` cho khớp.

### Build production

```bash
npm run build
npm run start
```

---

## Cấu hình biến môi trường

File `.env` tại gốc dự án:

```env
# Bắt buộc — kết nối PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/apex_fitness?schema=public"

# Bắt buộc — bí mật ký JWT (tạo bằng: openssl rand -base64 32)
AUTH_SECRET="your-random-secret-here"

# Bắt buộc — URL của ứng dụng (phải khớp với port thực tế)
AUTH_URL="http://localhost:3000"

# Tùy chọn — Google OAuth (đăng nhập bằng Google)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Tùy chọn — Cloudinary (upload video/ảnh workout)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Tùy chọn — Stripe (thanh toán premium)
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"
```

**Tạo `AUTH_SECRET` ngẫu nhiên:**
```bash
# Linux/macOS
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

---

## Lệnh Database

| Lệnh | Mô tả |
|---|---|
| `npm run db:generate` | Tái tạo Prisma Client sau khi sửa schema |
| `npm run db:push` | Đồng bộ schema lên database (dev) |
| `npm run db:migrate` | Tạo migration file (production) |
| `npm run db:seed` | Seed dữ liệu mẫu vào database |
| `npm run db:studio` | Mở Prisma Studio tại http://localhost:5555 |
| `npm run db:setup` | `db:push` + `db:seed` một lệnh |

> **Lưu ý:** `db:seed` sẽ xóa toàn bộ workout logs và workouts trước khi tạo lại. Không chạy trong môi trường production có dữ liệu thật.

---

## Tài khoản mặc định

Sau khi chạy `npm run db:seed`, hai tài khoản sau được tạo sẵn:

### Tài khoản Admin

| Trường | Giá trị |
|---|---|
| **Email** | `admin@apex.com` |
| **Mật khẩu** | `Admin123!` |
| **Quyền** | ADMIN — có thể tạo workouts mới, truy cập `/admin` |

### Tài khoản User thường

| Trường | Giá trị |
|---|---|
| **Email** | `athlete@apex.com` |
| **Mật khẩu** | `User1234!` |
| **Quyền** | USER — sử dụng tất cả tính năng thông thường |
| **Dữ liệu mẫu** | 8 workout logs đã được tạo sẵn |

---

## Tính năng hiện có

### Trang công khai (không cần đăng nhập)

#### Trang chủ `/`
- Landing page với thiết kế Nike/Apple Fitness
- Hiển thị các nhóm cơ (Muscle Groups) để lọc workout
- Thống kê nhanh về platform
- Nút CTA dẫn đến đăng ký / xem workouts

#### Danh sách Workout `/workouts`
- Hiển thị toàn bộ workout library
- **Lọc theo nhóm cơ:** CHEST, BACK, SHOULDERS, ARMS, CORE, LEGS, GLUTES, FULL BODY, CARDIO
- **Lọc theo độ khó:** BEGINNER, INTERMEDIATE, ADVANCED, ELITE
- **Tìm kiếm** theo tên và mô tả workout
- Phân trang (12 items / trang)
- Badge "Premium" trên các workout yêu cầu tài khoản premium

#### Chi tiết Workout `/workouts/[id]`
- Tên, mô tả đầy đủ, nhóm cơ, độ khó
- Thời lượng ước tính (phút) và lượng calo đốt
- Xem video hướng dẫn (nếu có)
- Form log workout ở cuối trang (yêu cầu đăng nhập)

#### Trang Premium `/premium`
- Thông tin gói Premium ($14.99/tháng)
- So sánh tính năng Free vs Premium
- Nút thanh toán qua Stripe Checkout

### Tính năng xác thực

#### Đăng ký `/auth/signup`
- Form đăng ký với: Tên, Email, Mật khẩu
- Yêu cầu mật khẩu: tối thiểu 8 ký tự, có chữ hoa, có số
- Tự động đăng nhập sau khi đăng ký thành công

#### Đăng nhập `/auth/login`
- Đăng nhập bằng Email + Mật khẩu
- Đăng nhập bằng Google OAuth (cần cấu hình Google Client ID)
- Chuyển hướng về `/dashboard` sau khi đăng nhập

### Trang yêu cầu đăng nhập

#### Dashboard `/dashboard`
- **Thống kê tuần:** số buổi tập, tổng thời gian (phút), tổng sets, tổng reps
- **Thống kê tháng:** tương tự tuần
- **Tổng số buổi tập** từ trước đến nay
- **Hoạt động gần đây:** 5 workout logs mới nhất với tên bài tập, nhóm cơ, thời gian
- Quick actions: dẫn đến xem workouts, log workout mới

#### Log Workout (form trong `/workouts/[id]`)
- Nhập thời gian tập thực tế (phút)
- Thêm nhiều sets: số reps + cân nặng (kg)
- Ghi chú (tùy chọn, tối đa 500 ký tự)
- Chuyển về dashboard sau khi lưu thành công

### Trang Admin (chỉ tài khoản ADMIN)

#### Quản lý Workout `/admin`
- Form tạo workout mới với đầy đủ thông tin:
  - Tên, mô tả
  - Nhóm cơ (dropdown)
  - Độ khó (dropdown)
  - Thời lượng (phút), calo ước tính
  - URL video (Cloudinary), URL ảnh bìa
  - Bật/tắt chế độ Premium-only
- Thông báo thành công / lỗi sau khi submit

---

## Cấu trúc dự án

```
apex-fitness/
├── prisma/
│   ├── schema.prisma       # Định nghĩa database schema
│   └── seed.ts             # Script seed dữ liệu mẫu
├── prisma.config.ts        # Cấu hình Prisma v7 (datasource URL)
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Landing page
│   │   ├── auth/
│   │   │   ├── login/      # Trang đăng nhập
│   │   │   └── signup/     # Trang đăng ký
│   │   ├── dashboard/      # Dashboard người dùng
│   │   ├── workouts/
│   │   │   ├── page.tsx    # Danh sách workouts
│   │   │   └── [id]/       # Chi tiết workout
│   │   ├── premium/        # Trang premium
│   │   ├── admin/          # Trang quản trị
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── [...nextauth]/  # NextAuth handler
│   │       │   └── register/       # POST đăng ký
│   │       ├── workouts/           # GET danh sách workouts
│   │       ├── logs/               # POST/GET workout logs
│   │       ├── dashboard/summary/  # GET thống kê dashboard
│   │       ├── admin/workouts/     # POST tạo workout (admin)
│   │       └── stripe/checkout/    # POST tạo Stripe session
│   ├── components/
│   │   ├── Navbar.tsx          # Header navigation (server)
│   │   ├── Footer.tsx          # Footer
│   │   ├── SignOutButton.tsx    # Nút đăng xuất (client)
│   │   ├── LogWorkoutForm.tsx   # Form log workout (client)
│   │   ├── DashboardClient.tsx  # Dashboard UI (client)
│   │   ├── WorkoutsClient.tsx   # Workout listing + filter (client)
│   │   ├── AdminClient.tsx      # Admin form (client)
│   │   └── PremiumClient.tsx    # Premium page UI (client)
│   ├── lib/
│   │   ├── db.ts            # Prisma client singleton
│   │   ├── auth.ts          # NextAuth config (full, server-only)
│   │   ├── auth.config.ts   # NextAuth config (Edge-safe, middleware)
│   │   ├── validations.ts   # Zod schemas
│   │   ├── stripe.ts        # Stripe client
│   │   └── cloudinary.ts    # Cloudinary helpers
│   ├── middleware.ts         # Route protection (Edge runtime)
│   └── types/
│       └── next-auth.d.ts   # Mở rộng Session type
└── .env                     # Biến môi trường
```

---

## API Endpoints

### Công khai

| Method | Path | Mô tả |
|---|---|---|
| `GET` | `/api/workouts` | Lấy danh sách workouts với filter và phân trang |

**Query params của `GET /api/workouts`:**
- `muscleGroup` — CHEST, BACK, SHOULDERS, ARMS, CORE, LEGS, GLUTES, FULL_BODY, CARDIO
- `difficulty` — BEGINNER, INTERMEDIATE, ADVANCED, ELITE
- `search` — tìm theo tên / mô tả
- `page` — số trang (mặc định: 1)
- `limit` — số items/trang (mặc định: 12, tối đa: 50)

### Xác thực

| Method | Path | Mô tả |
|---|---|---|
| `POST` | `/api/auth/register` | Đăng ký tài khoản mới |
| `GET/POST` | `/api/auth/[...nextauth]` | NextAuth handler (login, logout, OAuth) |

**Body của `POST /api/auth/register`:**
```json
{
  "name": "Tên người dùng",
  "email": "user@example.com",
  "password": "Password1"
}
```

### Yêu cầu đăng nhập

| Method | Path | Mô tả |
|---|---|---|
| `POST` | `/api/logs` | Tạo workout log mới |
| `GET` | `/api/logs` | Lấy lịch sử workout logs của user |
| `GET` | `/api/dashboard/summary` | Lấy thống kê dashboard |
| `POST` | `/api/stripe/checkout` | Tạo Stripe Checkout session |

**Body của `POST /api/logs`:**
```json
{
  "workoutId": "cuid-của-workout",
  "duration": 45,
  "setsData": [
    { "reps": 10, "weight": 60 },
    { "reps": 8, "weight": 65 }
  ],
  "notes": "Cảm giác tốt hôm nay",
  "date": "2026-03-17T10:00:00.000Z"
}
```

### Chỉ Admin

| Method | Path | Mô tả |
|---|---|---|
| `POST` | `/api/admin/workouts` | Tạo workout mới |

**Body của `POST /api/admin/workouts`:**
```json
{
  "name": "Tên bài tập",
  "description": "Mô tả chi tiết (ít nhất 10 ký tự)",
  "muscleGroup": "CHEST",
  "difficulty": "INTERMEDIATE",
  "duration": 30,
  "calories": 250,
  "isPremium": false,
  "videoUrl": "https://res.cloudinary.com/...",
  "imageUrl": "https://res.cloudinary.com/..."
}
```

---

## Luồng bảo vệ Route (Middleware)

| Route | Điều kiện truy cập |
|---|---|
| `/dashboard` | Phải đăng nhập |
| `/workouts/log` | Phải đăng nhập |
| `/admin` | Phải đăng nhập + role ADMIN |
| `/auth/login`, `/auth/signup` | Tự động redirect về `/dashboard` nếu đã đăng nhập |
| Tất cả trang còn lại | Công khai |
