import { IsString, IsNumber, IsOptional, Min, IsIn } from 'class-validator'

export class CreatePagoDto {
  @IsString()
  nominaId: string

  @IsNumber()
  @Min(0)
  monto: number

  @IsString()
  @IsIn(['TRANSFERENCIA', 'EFECTIVO', 'CHEQUE'])
  metodoPago: string

  @IsString()
  @IsOptional()
  referencia?: string

  @IsString()
  @IsOptional()
  comprobante?: string

  @IsString()
  @IsOptional()
  notas?: string

  @IsString()
  isUser: string

  @IsString()
  @IsOptional()
  fechaPago?: string
}
