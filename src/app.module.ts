import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { NominaModule } from './nomina/nomina.module'
import { PagoModule } from './pago/pago.module'

@Module({
  imports: [PrismaModule, NominaModule, PagoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
