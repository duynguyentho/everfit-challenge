import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateMetricsTable1704067200000 implements MigrationInterface {
  name = 'CreateMetricsTable1704067200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.createTable(
      new Table({
        name: 'metrics',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'userId',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'metricType',
            type: 'enum',
            enum: ['DISTANCE', 'TEMPERATURE'],
            isNullable: false,
          },
          {
            name: 'value',
            type: 'decimal',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
          {
            name: 'unit',
            type: 'varchar',
            length: '10',
            isNullable: false,
          },
          {
            name: 'date',
            type: 'timestamp',
            isNullable: false,
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            isNullable: false,
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'metrics',
      new TableIndex({
        name: 'IDX_metrics_userId',
        columnNames: ['userId'],
      }),
    );

    await queryRunner.createIndex(
      'metrics',
      new TableIndex({
        name: 'IDX_metrics_metricType',
        columnNames: ['metricType'],
      }),
    );

    await queryRunner.createIndex(
      'metrics',
      new TableIndex({
        name: 'IDX_metrics_date',
        columnNames: ['date'],
      }),
    );

    await queryRunner.createIndex(
      'metrics',
      new TableIndex({
        name: 'IDX_metrics_userId_metricType_date',
        columnNames: ['userId', 'metricType', 'date'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex(
      'metrics',
      'IDX_metrics_userId_metricType_date',
    );
    await queryRunner.dropIndex('metrics', 'IDX_metrics_date');
    await queryRunner.dropIndex('metrics', 'IDX_metrics_metricType');
    await queryRunner.dropIndex('metrics', 'IDX_metrics_userId');

    await queryRunner.dropTable('metrics');
  }
}
