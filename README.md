# EverFit Metrics API

A simple metrics tracking API for distance and temperature measurements.

## Tech Stack

- **NestJS** - Node.js framework
- **TypeScript** - Programming language
- **PostgreSQL** - Database
- **Docker** - Containerization

## How to Run

### Local Development

1. **Install dependencies**
```bash
yarn install
```

2. **Setup database**
```bash
# Create .env file with your database config
yarn migration:run
```

3. **Start server**
```bash
yarn start:dev
```

### Docker

1. **Start with Docker**
```bash
docker-compose up --build
```

2. **Run migrations**
```bash
docker-compose exec app yarn migration:run
```

3. **Access API**
- http://localhost:3000

## API Endpoints

- `POST /metrics` - Create metric
- `GET /metrics` - Get metrics
- `GET /metrics/chart` - Get chart data

## Supported Units

- **Distance**: m, cm, in, ft, yd
- **Temperature**: C, F, K

## Testing

```bash
yarn test
```

## API Documentation

- http://localhost:3000/api
