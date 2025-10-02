import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CreateMetricDto } from '../dto/create-metric.dto';
import { GetChartDataDto } from '../dto/get-chart-data.dto';
import { GetMetricsDto } from '../dto/get-metrics.dto';
import {
  MetricResponseDto,
  ChartDataResponseDto,
} from '../dto/metric-response.dto';
import { MetricType, ChartPeriod } from '../enums/metrics.enum';
import { CreateMetricUseCase } from '../usecases/create-metric.usecase';
import { GetMetricsUseCase } from '../usecases/get-metrics.usecase';
import { GetChartDataUseCase } from '../usecases/get-chart-data.usecase';
import { ResponseWrapper } from '../../../common/utils/response-wrapper.util';
import { ApiResponse as ApiResponseInterface } from '../../../common/interfaces/api-response.interface';

@ApiTags('metrics')
@Controller('metrics')
export class MetricsController {
  constructor(
    private readonly createMetricUseCase: CreateMetricUseCase,
    private readonly getMetricsUseCase: GetMetricsUseCase,
    private readonly getChartDataUseCase: GetChartDataUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new metric',
    description:
      'Add a new metric entry for a user with date, value, unit, and metric type',
  })
  @ApiResponse({
    status: 201,
    description: 'Metric created successfully',
    type: MetricResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data or unit for metric type',
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async createMetric(
    @Body() createMetricDto: CreateMetricDto,
  ): Promise<ApiResponseInterface<MetricResponseDto>> {
    const result = await this.createMetricUseCase.execute(createMetricDto);
    return ResponseWrapper.success(result);
  }

  @Get()
  @ApiOperation({
    summary: 'Get metrics list',
    description:
      'Retrieve a list of metrics for a user, optionally filtered by metric type and with unit conversion',
  })
  @ApiResponse({
    status: 200,
    description: 'List of metrics retrieved successfully',
    type: [MetricResponseDto],
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid query parameters',
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async getMetrics(
    @Query() getMetricsDto: GetMetricsDto,
  ): Promise<ApiResponseInterface<MetricResponseDto[]>> {
    const result = await this.getMetricsUseCase.execute(getMetricsDto);
    return ResponseWrapper.success(result);
  }

  @Get('chart')
  @ApiOperation({
    summary: 'Get chart data',
    description:
      'Retrieve aggregated chart data for a specific period with daily latest metrics and optional unit conversion',
  })
  @ApiQuery({
    name: 'userId',
    required: true,
    description: 'User ID to filter metrics',
  })
  @ApiQuery({
    name: 'metricType',
    required: true,
    description: 'Type of metric',
    enum: MetricType,
  })
  @ApiQuery({
    name: 'period',
    required: true,
    description: 'Time period in months',
    enum: ChartPeriod,
  })
  @ApiQuery({
    name: 'unit',
    required: false,
    description: 'Target unit for conversion (optional)',
  })
  @ApiResponse({
    status: 200,
    description: 'Chart data retrieved successfully',
    type: ChartDataResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid query parameters',
  })
  async getChartData(
    @Query() getChartDataDto: GetChartDataDto,
  ): Promise<ApiResponseInterface<ChartDataResponseDto>> {
    const result = await this.getChartDataUseCase.execute(getChartDataDto);
    return ResponseWrapper.success(result);
  }
}
