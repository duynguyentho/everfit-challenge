import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMetricUseCase } from 'src/modules/metrics/usecases/create-metric.usecase';
import { Metric } from 'src/modules/metrics/entities/metric.entity';
import { CreateMetricDto } from 'src/modules/metrics/dto/create-metric.dto';
import { MetricType } from 'src/modules/metrics/enums/metrics.enum';
import {
  ValidationError,
  DatabaseError,
} from 'src/common/errors/custom-errors';

describe('CreateMetricUseCase', () => {
  let useCase: CreateMetricUseCase;
  let repository: Repository<Metric>;

  const mockRepository = {
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateMetricUseCase,
        {
          provide: getRepositoryToken(Metric),
          useValue: mockRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateMetricUseCase>(CreateMetricUseCase);
    repository = module.get<Repository<Metric>>(getRepositoryToken(Metric));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const validDto: CreateMetricDto = {
      userId: 'user123',
      metricType: MetricType.DISTANCE,
      value: 100.5,
      unit: 'm',
      date: new Date().toISOString(),
    };

    const savedMetric: Metric = {
      id: 'uuid-123',
      userId: 'user123',
      metricType: MetricType.DISTANCE,
      value: 100.5,
      unit: 'm',
      date: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    it('should create metric successfully', async () => {
      mockRepository.save.mockResolvedValue(savedMetric);

      const result = await useCase.execute(validDto);

      expect(mockRepository.save).toHaveBeenCalledWith({
        userId: 'user123',
        metricType: MetricType.DISTANCE,
        value: 100.5,
        unit: 'm',
        date: expect.any(Date),
      });
      expect(result).toEqual({
        id: 'uuid-123',
        userId: 'user123',
        metricType: MetricType.DISTANCE,
        value: 100.5,
        unit: 'm',
        date: expect.any(Date),
        createdAt: savedMetric.createdAt,
        updatedAt: savedMetric.updatedAt,
      });
    });

    it('should throw ValidationError for invalid unit', async () => {
      const invalidDto = { ...validDto, unit: 'invalid' };

      await expect(useCase.execute(invalidDto)).rejects.toThrow(
        ValidationError,
      );
      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should handle temperature metric', async () => {
      const tempDto = {
        ...validDto,
        metricType: MetricType.TEMPERATURE,
        unit: 'C',
      };
      const tempMetric = {
        ...savedMetric,
        metricType: MetricType.TEMPERATURE,
        unit: 'C',
      };
      mockRepository.save.mockResolvedValue(tempMetric);

      const result = await useCase.execute(tempDto);

      expect(result.metricType).toBe(MetricType.TEMPERATURE);
      expect(result.unit).toBe('C');
    });
  });
});
