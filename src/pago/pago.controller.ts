import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { PagoService } from './pago.service'
import { CreatePagoDto } from './dto/create-pago.dto'
import { UpdatePagoDto } from './dto/update-pago.dto'

@Controller()
export class PagoController {
  constructor (private readonly pagoService: PagoService) {}

  @MessagePattern({ cmd: 'createPago' })
  create (@Payload() createPagoDto: CreatePagoDto) {
    return this.pagoService.create(createPagoDto)
  }

  @MessagePattern({ cmd: 'findAllPagos' })
  findAll () {
    return this.pagoService.findAll()
  }

  @MessagePattern({ cmd: 'findOnePago' })
  findOne (@Payload() id: string) {
    return this.pagoService.findOne(id)
  }

  @MessagePattern({ cmd: 'findPagosByNomina' })
  findByNomina (@Payload() nominaId: string) {
    return this.pagoService.findByNomina(nominaId)
  }

  @MessagePattern({ cmd: 'updatePago' })
  update (@Payload() updatePagoDto: UpdatePagoDto) {
    const { id, ...data } = updatePagoDto
    return this.pagoService.update(id!, data)
  }

  @MessagePattern({ cmd: 'removePago' })
  remove (@Payload() id: string) {
    return this.pagoService.remove(id)
  }

  @MessagePattern({ cmd: 'getPagoResumen' })
  getResumen (@Payload() nominaId?: string) {
    return this.pagoService.getResumen(nominaId)
  }
}
