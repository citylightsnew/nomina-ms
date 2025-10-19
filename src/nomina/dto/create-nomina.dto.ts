import { IsString, IsNumber, IsOptional, Min } from 'class-validator'

export class CreateNominaDto {
  @IsString()
  userId: string

  @IsNumber()
  @Min(0)
  cantidad: number

  @IsNumber()
  @Min(0)
  extra: number

  @IsString()
  @IsOptional()
  descripcion?: string

  @IsString()
  periodo: string

  @IsNumber()
  anio: number

  @IsNumber()
  @Min(1)
  mes: number

  @IsString()
  isUser: string
}
