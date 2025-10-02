import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetMetricsUseCase } from 'src/modules/metrics/usecases/get-metrics.usecase';
import { Metric } from 'src/modules/metrics/entities/metric.entity';
import { GetMetricsDto } from 'src/modules/metrics/dto/get-metrics.dto';
import { MetricType } from 'src/modules/metrics/enums/metrics.enum';
import {
  ValidationError,
  DatabaseError,
} from 'src/common/errors/custom-errors';

describe('GetMetricsUseCase', () => {
  let useCase: GetMetricsUseCase;
  let repository: Repository<Metric>;

  const mockRepository = {
    find: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetMetricsUseCase,
        {
          provide: getRepositoryToken(Metric),
          useValue: mockRepository,
        },
      ],
    }).compile();

    useCase = module.get<GetMetricsUseCase>(GetMetricsUseCase);
    repository = module.get<Repository<Metric>>(getRepositoryToken(Metric));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const validDto: GetMetricsDto = {
      userId: 'user123',
      metricType: MetricType.DISTANCE,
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

    it('should return metrics successfully', async () => {
      mockRepository.find.mockResolvedValue(mockMetrics);

      const result = await useCase.execute(validDto);

      expect(mockRepository.find).toHaveBeenCalledWith({
        where: {
          userId: 'user123',
          metricType: MetricType.DISTANCE,
        },
        order: {
          date: 'DESC',
        },
      });
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('uuid-1');
    });

    it('should throw ValidationError for missing userId', async () => {
      const invalidDto = { ...validDto, userId: '' };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
      expect(mockRepository.find).not.toHaveBeenCalled();
    });

    it('should throw ValidationError for missing metricType', async () => {
      const invalidDto = { ...validDto, metricType: undefined };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
      expect(mockRepository.find).not.toHaveBeenCalled();
    });

    it('should throw DatabaseError when find fails', async () => {
      mockRepository.find.mockRejectedValue(new Error('Database error'));

      await expect(useCase.execute(validDto)).rejects.toThrow(DatabaseError);
    });

    it('should return empty array when no metrics found', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await useCase.execute(validDto);

      expect(result).toEqual([]);
    });

    it('should handle temperature metrics', async () => {
      const tempDto = { ...validDto, metricType: MetricType.TEMPERATURE };
      const tempMetrics = mockMetrics.map((m) => ({
        ...m,
        metricType: MetricType.TEMPERATURE,
        unit: 'C',
      }));
      mockRepository.find.mockResolvedValue(tempMetrics);

      const result = await useCase.execute(tempDto);

      expect(result[0].metricType).toBe(MetricType.TEMPERATURE);
      expect(result[0].unit).toBe('C');
    });

    it('should work without unit conversion', async () => {
      const dtoWithoutUnit = {
        userId: 'user123',
        metricType: MetricType.DISTANCE,
      };
      mockRepository.find.mockResolvedValue(mockMetrics);

      const result = await useCase.execute(dtoWithoutUnit);

      expect(result).toHaveLength(2);
      expect(result[0].convertedValue).toBeUndefined();
    });
  });
});
