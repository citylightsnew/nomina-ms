-- CreateTable
CREATE TABLE "Nomina" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "cantidad" DOUBLE PRECISION NOT NULL,
    "extra" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "descripcion" TEXT,
    "periodo" TEXT NOT NULL,
    "anio" INTEGER NOT NULL,
    "mes" INTEGER NOT NULL,
    "isUser" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Nomina_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pago" (
    "id" TEXT NOT NULL,
    "nominaId" TEXT NOT NULL,
    "monto" DOUBLE PRECISION NOT NULL,
    "metodoPago" TEXT NOT NULL DEFAULT 'TRANSFERENCIA',
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "referencia" TEXT,
    "comprobante" TEXT,
    "notas" TEXT,
    "isUser" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaPago" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pago_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PagoMensualEmpleado" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "anio" INTEGER NOT NULL,
    "mes" INTEGER NOT NULL,
    "montoTotal" DOUBLE PRECISION NOT NULL,
    "montoPagado" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "montoSaldo" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "referencia" TEXT,
    "isUser" TEXT NOT NULL,
    "fechaPago" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PagoMensualEmpleado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CuotaMensualResidente" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "anio" INTEGER NOT NULL,
    "mes" INTEGER NOT NULL,
    "monto" DOUBLE PRECISION NOT NULL DEFAULT 100.0,
    "montoMorosidad" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "montoTotal" DOUBLE PRECISION NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "fechaVencimiento" TIMESTAMP(3) NOT NULL,
    "fechaVencimientoGracia" TIMESTAMP(3),
    "fechaPago" TIMESTAMP(3),
    "diasMorosidad" INTEGER NOT NULL DEFAULT 0,
    "porcentajeMorosidad" DOUBLE PRECISION NOT NULL DEFAULT 10.0,
    "metodoPago" TEXT,
    "referencia" TEXT,
    "stripeSessionId" TEXT,
    "comprobante" TEXT,
    "notas" TEXT,
    "isUser" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CuotaMensualResidente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConfiguracionNomina" (
    "id" TEXT NOT NULL,
    "clave" TEXT NOT NULL,
    "valor" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "descripcion" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConfiguracionNomina_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Nomina_userId_idx" ON "Nomina"("userId");

-- CreateIndex
CREATE INDEX "Nomina_anio_mes_idx" ON "Nomina"("anio", "mes");

-- CreateIndex
CREATE UNIQUE INDEX "Nomina_userId_anio_mes_key" ON "Nomina"("userId", "anio", "mes");

-- CreateIndex
CREATE INDEX "Pago_nominaId_idx" ON "Pago"("nominaId");

-- CreateIndex
CREATE INDEX "Pago_estado_idx" ON "Pago"("estado");

-- CreateIndex
CREATE INDEX "PagoMensualEmpleado_userId_idx" ON "PagoMensualEmpleado"("userId");

-- CreateIndex
CREATE INDEX "PagoMensualEmpleado_anio_mes_idx" ON "PagoMensualEmpleado"("anio", "mes");

-- CreateIndex
CREATE UNIQUE INDEX "PagoMensualEmpleado_userId_anio_mes_key" ON "PagoMensualEmpleado"("userId", "anio", "mes");

-- CreateIndex
CREATE INDEX "CuotaMensualResidente_userId_idx" ON "CuotaMensualResidente"("userId");

-- CreateIndex
CREATE INDEX "CuotaMensualResidente_anio_mes_idx" ON "CuotaMensualResidente"("anio", "mes");

-- CreateIndex
CREATE INDEX "CuotaMensualResidente_estado_idx" ON "CuotaMensualResidente"("estado");

-- CreateIndex
CREATE UNIQUE INDEX "CuotaMensualResidente_userId_anio_mes_key" ON "CuotaMensualResidente"("userId", "anio", "mes");

-- CreateIndex
CREATE UNIQUE INDEX "ConfiguracionNomina_clave_key" ON "ConfiguracionNomina"("clave");

-- AddForeignKey
ALTER TABLE "Pago" ADD CONSTRAINT "Pago_nominaId_fkey" FOREIGN KEY ("nominaId") REFERENCES "Nomina"("id") ON DELETE CASCADE ON UPDATE CASCADE;
