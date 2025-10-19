import { Injectable, HttpStatus, Logger } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'
import { PrismaService } from '../prisma/prisma.service'
import { CreatePagoDto } from './dto/create-pago.dto'
import { UpdatePagoDto } from './dto/update-pago.dto'

@Injectable()
export class PagoService {
  private readonly logger = new Logger('PagoService')

  constructor (private prisma: PrismaService) {}

  async create (createPagoDto: CreatePagoDto) {
    try {
      const nomina = await this.prisma.nomina.findUnique({
        where: { id: createPagoDto.nominaId },
      })

      if (!nomina) {
        throw new RpcException({
          status: HttpStatus.NOT_FOUND,
          message: 'Nómina no encontrada',
        })
      }

      const pagoData: any = {
        ...createPagoDto,
      }

      if (createPagoDto.fechaPago && !createPagoDto['estado']) {
        pagoData.estado = 'COMPLETADO'
        pagoData.fechaPago = new Date(createPagoDto.fechaPago)
      }

      return await this.prisma.pago.create({
        data: pagoData,
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: error.status || HttpStatus.BAD_REQUEST,
        message: error.message,
      })
    }
  }

  async findAll () {
    try {
      return await this.prisma.pago.findMany({
        include: {
          nomina: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener pagos',
      })
    }
  }

  async findOne (id: string) {
    try {
      const pago = await this.prisma.pago.findUnique({
        where: { id },
        include: {
          nomina: true,
        },
      })

      if (!pago) {
        throw new RpcException({
          status: HttpStatus.NOT_FOUND,
          message: `Pago con id ${id} no encontrado`,
        })
      }

      return pago
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: error.status || HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      })
    }
  }

  async findByNomina (nominaId: string) {
    try {
      return await this.prisma.pago.findMany({
        where: { nominaId },
        orderBy: {
          createdAt: 'desc',
        },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener pagos de la nómina',
      })
    }
  }

  async update (id: string, updatePagoDto: UpdatePagoDto) {
    try {
      await this.findOne(id) // Verificar que existe

      const updateData: any = { ...updatePagoDto }

      // Si se marca como completado y no tiene fecha de pago, agregarla
      if (updatePagoDto.estado === 'COMPLETADO' && !updatePagoDto.fechaPago) {
        updateData.fechaPago = new Date()
      }

      return await this.prisma.pago.update({
        where: { id },
        data: updateData,
        include: {
          nomina: true,
        },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: error.status || HttpStatus.BAD_REQUEST,
        message: error.message,
      })
    }
  }

  async remove (id: string) {
    try {
      await this.findOne(id) // Verificar que existe

      return await this.prisma.pago.delete({
        where: { id },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: error.status || HttpStatus.BAD_REQUEST,
        message: error.message,
      })
    }
  }

  async getResumen (nominaId?: string) {
    try {
      const where = nominaId ? { nominaId } : {}

      const pagos = await this.prisma.pago.findMany({
        where,
      })

      const totalPagos = pagos.length
      const totalMonto = pagos.reduce((sum, p) => sum + p.monto, 0)
      const totalCompletados = pagos.filter((p) => p.estado === 'COMPLETADO').length
      const totalPendientes = pagos.filter((p) => p.estado === 'PENDIENTE').length
      const montoCompletado = pagos
        .filter((p) => p.estado === 'COMPLETADO')
        .reduce((sum, p) => sum + p.monto, 0)
      const montoPendiente = pagos
        .filter((p) => p.estado === 'PENDIENTE')
        .reduce((sum, p) => sum + p.monto, 0)

      return {
        totalPagos,
        totalMonto,
        totalCompletados,
        totalPendientes,
        montoCompletado,
        montoPendiente,
      }
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener resumen',
      })
    }
  }
}
