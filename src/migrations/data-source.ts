import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Metric } from '../modules/metrics/entities/metric.entity';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'dave',
  password: process.env.DB_PASSWORD || 'duynt2201',
  database: process.env.DB_DATABASE || 'everfit_metrics',
  entities: [Metric],
  migrations: ['src/migrations/*.ts'],
  migrationsTableName: 'typeorm_migrations',
  synchronize: false,
  logging: true,
});
