import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create students table
    await queryRunner.createTable(
      new Table({
        name: 'students',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '100',
          },
          {
            name: 'email',
            type: 'varchar',
            length: '100',
            isUnique: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
        ],
      }),
      true,
    );

    // Create courses table
    await queryRunner.createTable(
      new Table({
        name: 'courses',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'title',
            type: 'varchar',
            length: '100',
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
        ],
      }),
      true,
    );

    // Create junction table for many-to-many relationship
    await queryRunner.createTable(
      new Table({
        name: 'student_courses',
        columns: [
          {
            name: 'student_id',
            type: 'uuid',
          },
          {
            name: 'course_id',
            type: 'uuid',
          },
        ],
      }),
      true,
    );

    // Add foreign keys
    await queryRunner.createForeignKey(
      'student_courses',
      new TableForeignKey({
        columnNames: ['student_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'students',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'student_courses',
      new TableForeignKey({
        columnNames: ['course_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'courses',
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys
    const table = await queryRunner.getTable('student_courses');
    if (!table) {
      throw new Error('Table student_courses not found');
    }
    const studentForeignKey = table.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('student_id') !== -1,
    );
    const courseForeignKey = table.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('course_id') !== -1,
    );

    if (studentForeignKey) {
      await queryRunner.dropForeignKey('student_courses', studentForeignKey);
    }
    if (courseForeignKey) {
      await queryRunner.dropForeignKey('student_courses', courseForeignKey);
    }

    // Drop tables
    await queryRunner.dropTable('student_courses');
    await queryRunner.dropTable('courses');
    await queryRunner.dropTable('students');
  }
}
