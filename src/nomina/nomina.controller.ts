import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { NominaService } from './nomina.service'
import { CreateNominaDto } from './dto/create-nomina.dto'
import { UpdateNominaDto } from './dto/update-nomina.dto'

@Controller()
export class NominaController {
  constructor (private readonly nominaService: NominaService) {}

  @MessagePattern({ cmd: 'createNomina' })
  create (@Payload() createNominaDto: CreateNominaDto) {
    return this.nominaService.create(createNominaDto)
  }

  @MessagePattern({ cmd: 'findAllNominas' })
  findAll () {
    return this.nominaService.findAll()
  }

  @MessagePattern({ cmd: 'findOneNomina' })
  findOne (@Payload() id: string) {
    return this.nominaService.findOne(id)
  }

  @MessagePattern({ cmd: 'findNominasByUser' })
  findByUser (@Payload() userId: string) {
    return this.nominaService.findByUser(userId)
  }

  @MessagePattern({ cmd: 'findNominasByPeriodo' })
  findByPeriodo (@Payload() data: { anio: number; mes: number }) {
    return this.nominaService.findByPeriodo(data.anio, data.mes)
  }

  @MessagePattern({ cmd: 'updateNomina' })
  update (@Payload() updateNominaDto: UpdateNominaDto) {
    const { id, ...data } = updateNominaDto
    return this.nominaService.update(id!, data)
  }

  @MessagePattern({ cmd: 'removeNomina' })
  remove (@Payload() id: string) {
    return this.nominaService.remove(id)
  }

  @MessagePattern({ cmd: 'getNominaResumen' })
  getResumen (@Payload() userId?: string) {
    return this.nominaService.getResumen(userId)
  }
}
