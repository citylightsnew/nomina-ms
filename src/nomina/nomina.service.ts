import { Injectable, HttpStatus, Logger } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'
import { PrismaService } from '../prisma/prisma.service'
import { CreateNominaDto } from './dto/create-nomina.dto'
import { UpdateNominaDto } from './dto/update-nomina.dto'

@Injectable()
export class NominaService {
  private readonly logger = new Logger('NominaService')

  constructor (private prisma: PrismaService) {}

  async create (createNominaDto: CreateNominaDto) {
    try {
      const existente = await this.prisma.nomina.findUnique({
        where: {
          userId_anio_mes: {
            userId: createNominaDto.userId,
            anio: createNominaDto.anio,
            mes: createNominaDto.mes,
          },
        },
      })

      if (existente) {
        throw new RpcException({
          status: HttpStatus.BAD_REQUEST,
          message: 'Ya existe una nómina para este trabajador en este período',
        })
      }

      return await this.prisma.nomina.create({
        data: createNominaDto,
        include: {
          pagos: true,
        },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: error.message,
      })
    }
  }

  async findAll () {
    try {
      return await this.prisma.nomina.findMany({
        include: {
          pagos: true,
        },
        orderBy: [
          { anio: 'desc' },
          { mes: 'desc' },
          { createdAt: 'desc' },
        ],
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener nóminas',
      })
    }
  }

  async findOne (id: string) {
    try {
      const nomina = await this.prisma.nomina.findUnique({
        where: { id },
        include: {
          pagos: true,
        },
      })

      if (!nomina) {
        throw new RpcException({
          status: HttpStatus.NOT_FOUND,
          message: `Nómina con id ${id} no encontrada`,
        })
      }

      return nomina
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: error.status || HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      })
    }
  }

  async findByUser (userId: string) {
    try {
      return await this.prisma.nomina.findMany({
        where: { userId },
        include: {
          pagos: true,
        },
        orderBy: [
          { anio: 'desc' },
          { mes: 'desc' },
        ],
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener nóminas del trabajador',
      })
    }
  }

  async findByPeriodo (anio: number, mes: number) {
    try {
      return await this.prisma.nomina.findMany({
        where: {
          anio,
          mes,
        },
        include: {
          pagos: true,
        },
      })
    } catch (error) {
      this.logger.error(error)
      throw new RpcException({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error al obtener nóminas del período',
      })
    }
  }

  async update (id: string, updateNominaDto: UpdateNominaDto) {
    try {
      await this.findOne(id) // Verificar que existe

      return await this.prisma.nomina.update({
        where: { id },
        data: updateNominaDto,
        include: {
          pagos: true,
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
      // Verificar si tiene pagos asociados
      const nomina = await this.prisma.nomina.findUnique({
        where: { id },
        include: { pagos: true },
      })

      if (!nomina) {
        throw new RpcException({
          status: HttpStatus.NOT_FOUND,
          message: `Nómina con id ${id} no encontrada`,
        })
      }

      if (nomina.pagos.length > 0) {
        throw new RpcException({
          status: HttpStatus.BAD_REQUEST,
          message: 'No se puede eliminar la nómina porque tiene pagos asociados',
        })
      }

      return await this.prisma.nomina.delete({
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

  async getResumen (userId?: string) {
    try {
      const where = userId ? { userId } : {}

      const nominas = await this.prisma.nomina.findMany({
        where,
        include: {
          pagos: true,
        },
      })

      const totalNominas = nominas.length
      const totalMonto = nominas.reduce((sum, n) => sum + n.cantidad + n.extra, 0)
      const totalPagado = nominas.reduce(
        (sum, n) =>
          sum +
          n.pagos
            .filter((p) => p.estado === 'COMPLETADO')
            .reduce((s, p) => s + p.monto, 0),
        0
      )
      const totalPendiente = totalMonto - totalPagado

      return {
        totalNominas,
        totalMonto,
        totalPagado,
        totalPendiente,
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
