import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacultiesModule } from './faculties/faculties.module.js';

@Module({
  imports: [
    FacultiesModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Admin',
      database: 'faculty_management_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}