import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateFacultyDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  Id: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  Name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  expertise: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  noOfPublication: number;
}