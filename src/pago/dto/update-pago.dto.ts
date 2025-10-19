import { PartialType } from '@nestjs/mapped-types'
import { CreatePagoDto } from './create-pago.dto'
import { IsString, IsOptional } from 'class-validator'

export class UpdatePagoDto extends PartialType(CreatePagoDto) {
  @IsString()
  @IsOptional()
  id?: string

  @IsString()
  @IsOptional()
  estado?: string
}
