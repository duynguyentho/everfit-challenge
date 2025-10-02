# Metric Tracking System - Setup Guide

## Yêu cầu hệ thống

- Node.js (v18+)
- PostgreSQL (v12+)
- Yarn package manager

## Cài đặt Database

### 1. Cài đặt PostgreSQL

**Trên macOS (sử dụng Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

**Trên Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Tạo Database và User

```bash
# Đăng nhập vào PostgreSQL
psql postgres

# Tạo database
CREATE DATABASE everfit_metrics;

# Tạo user (tùy chọn)
CREATE USER everfit_user WITH PASSWORD 'password';

# Cấp quyền
GRANT ALL PRIVILEGES ON DATABASE everfit_metrics TO everfit_user;

# Thoát
\q
```

### 3. Cấu hình Environment

Tạo file `.env` trong thư mục root:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=everfit_metrics

# Application Configuration
NODE_ENV=development
PORT=3000
```

## Cài đặt Dependencies

```bash
yarn install
```

## Database Setup

TypeORM sẽ tự động tạo bảng trong development mode khi start ứng dụng.

## Chạy ứng dụng

```bash
# Development mode
yarn start:dev

# Production mode
yarn build
yarn start:prod
```

## API Endpoints

### 1. Thêm Metric mới
```
POST /metrics
Content-Type: application/json

{
  "userId": "user123",
  "metricType": "DISTANCE",
  "value": 100,
  "unit": "m",
  "date": "2024-01-15T10:30:00Z"
}
```

### 2. Lấy danh sách Metrics
```
GET /metrics?userId=user123&metricType=DISTANCE&unit=ft
```

### 3. Lấy dữ liệu cho biểu đồ
```
GET /metrics/chart?userId=user123&metricType=TEMPERATURE&period=1&unit=°F
```

## Các đơn vị được hỗ trợ

### Distance (Khoảng cách)
- `m` - Meter
- `cm` - Centimeter
- `in` - Inch
- `ft` - Feet
- `yd` - Yard

### Temperature (Nhiệt độ)
- `°C` - Celsius
- `°F` - Fahrenheit
- `°K` - Kelvin

## Kiểm tra kết nối Database

Sau khi chạy ứng dụng, TypeORM sẽ tự động tạo bảng `metrics` nếu chưa tồn tại (trong development mode).
