import { PartialType } from '@nestjs/mapped-types'
import { CreateNominaDto } from './create-nomina.dto'
import { IsString, IsOptional } from 'class-validator'

export class UpdateNominaDto extends PartialType(CreateNominaDto) {
  @IsString()
  @IsOptional()
  id?: string
}
