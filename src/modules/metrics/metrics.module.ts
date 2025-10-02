import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetricsController } from './controllers/metrics.controller';
import { Metric } from './entities/metric.entity';
import { CreateMetricUseCase } from './usecases/create-metric.usecase';
import { GetMetricsUseCase } from './usecases/get-metrics.usecase';
import { GetChartDataUseCase } from './usecases/get-chart-data.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([Metric])],
  controllers: [MetricsController],
  providers: [CreateMetricUseCase, GetMetricsUseCase, GetChartDataUseCase],
})
export class MetricsModule {}
