import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetChartDataUseCase } from 'src/modules/metrics/usecases/get-chart-data.usecase';
import { Metric } from 'src/modules/metrics/entities/metric.entity';
import { GetChartDataDto } from 'src/modules/metrics/dto/get-chart-data.dto';
import {
  MetricType,
  ChartPeriod,
} from 'src/modules/metrics/enums/metrics.enum';
import {
  ValidationError,
  DatabaseError,
} from 'src/common/errors/custom-errors';

describe('GetChartDataUseCase', () => {
  let useCase: GetChartDataUseCase;
  let repository: Repository<Metric>;

  const mockRepository = {
    createQueryBuilder: jest.fn(),
  };

  const mockQueryBuilder = {
    select: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    distinctOn: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    addOrderBy: jest.fn().mockReturnThis(),
    getMany: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetChartDataUseCase,
        {
          provide: getRepositoryToken(Metric),
          useValue: mockRepository,
        },
      ],
    }).compile();

    useCase = module.get<GetChartDataUseCase>(GetChartDataUseCase);
    repository = module.get<Repository<Metric>>(getRepositoryToken(Metric));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const validDto: GetChartDataDto = {
      userId: 'user123',
      metricType: MetricType.DISTANCE,
      period: ChartPeriod.ONE_MONTH,
      unit: 'ft',
    };

    const mockMetrics: Metric[] = [
      {
        id: 'uuid-1',
        userId: 'user123',
        metricType: MetricType.DISTANCE,
        value: 100.5,
        unit: 'm',
        date: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'uuid-2',
        userId: 'user123',
        metricType: MetricType.DISTANCE,
        value: 200.0,
        unit: 'm',
        date: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    beforeEach(() => {
      mockRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
    });

    it('should return chart data successfully', async () => {
      mockQueryBuilder.getMany.mockResolvedValue(mockMetrics);

      const result = await useCase.execute(validDto);

      expect(mockRepository.createQueryBuilder).toHaveBeenCalledWith('metric');
      expect(mockQueryBuilder.select).toHaveBeenCalledWith([
        'metric.id',
        'metric.value',
        'metric.unit',
        'metric.date',
        'metric.metricType',
        'metric.userId',
      ]);
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'metric.userId = :userId',
        { userId: 'user123' },
      );
      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'metric.metricType = :metricType',
        { metricType: MetricType.DISTANCE },
      );
      expect(mockQueryBuilder.distinctOn).toHaveBeenCalledWith([
        'DATE(metric.date)',
      ]);
      expect(result.data).toHaveLength(2);
      expect(result.period).toBe('1 month');
      expect(result.metricType).toBe(MetricType.DISTANCE);
      expect(result.totalPoints).toBe(2);
    });

    it('should throw ValidationError for missing userId', async () => {
      const invalidDto = { ...validDto, userId: '' };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
    });

    it('should throw ValidationError for missing metricType', async () => {
      const invalidDto = { ...validDto, metricType: undefined };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
    });

    it('should throw ValidationError for missing period', async () => {
      const invalidDto = { ...validDto, period: undefined };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
    });

    it('should throw ValidationError for invalid period', async () => {
      const invalidDto = { ...validDto, period: 'invalid' };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
    });

    it('should throw DatabaseError when query fails', async () => {
      mockQueryBuilder.getMany.mockRejectedValue(new Error('Database error'));

      await expect(useCase.execute(validDto)).rejects.toThrow(DatabaseError);
    });

    it('should return empty data when no metrics found', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([]);

      const result = await useCase.execute(validDto);

      expect(result.data).toEqual([]);
      expect(result.totalPoints).toBe(0);
    });

    it('should handle two months period', async () => {
      const twoMonthDto = { ...validDto, period: ChartPeriod.TWO_MONTHS };
      mockQueryBuilder.getMany.mockResolvedValue(mockMetrics);

      const result = await useCase.execute(twoMonthDto);

      expect(result.period).toBe('2 months');
    });

    it('should work without unit conversion', async () => {
      const dtoWithoutUnit = {
        userId: 'user123',
        metricType: MetricType.DISTANCE,
        period: ChartPeriod.ONE_MONTH,
      };
      mockQueryBuilder.getMany.mockResolvedValue(mockMetrics);

      const result = await useCase.execute(dtoWithoutUnit);

      expect(result.data[0].convertedValue).toBeUndefined();
      expect(result.data[0].convertedUnit).toBeUndefined();
    });

    it('should handle temperature metrics', async () => {
      const tempDto = {
        ...validDto,
        metricType: MetricType.TEMPERATURE,
        unit: 'F',
      };
      const tempMetrics = mockMetrics.map((m) => ({
        ...m,
        metricType: MetricType.TEMPERATURE,
        unit: 'C',
      }));
      mockQueryBuilder.getMany.mockResolvedValue(tempMetrics);

      const result = await useCase.execute(tempDto);

      expect(result.metricType).toBe(MetricType.TEMPERATURE);
    });
  });
});
