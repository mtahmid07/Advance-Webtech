import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faculties } from './entities/faculties.entity.js';
import { CreateFacultyDto } from './dtos/create-faculty.dto.js';

@Injectable()
export class FacultiesService {
  constructor(
    @InjectRepository(Faculties)
    private readonly facultiesRepo: Repository<Faculties>,
  ) {}

  async createFaculty(faculty: CreateFacultyDto): Promise<Faculties> {
    const existing = await this.facultiesRepo.findOne({
      where: { Id: faculty.Id },
    });
    if (existing) {
      throw new BadRequestException(
        `faculty with id ${faculty.Id} already exists`,
      );
    }
    try {
      const fac = this.facultiesRepo.create(faculty);
      return await this.facultiesRepo.save(fac);
    } catch {
      throw new BadRequestException('faculty creation failed');
    }
  }
}