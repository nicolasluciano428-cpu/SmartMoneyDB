use('SmartMoneyNOSQL');

db.Usuarios.insertMany([
  {
    _id: "70112233",
    nombre: "Valeria Mendoza",
    edad: NumberInt(22),
    genero: "Femenino",
    ingreso_mensual_usuario: 1400.00,
    tipo_trabajo: "Estudiante universitario y practicante",
    cuentas: [
      { id_cuenta_banco: "CTA-001", nombre_banco: "BCP", dinero_cuenta: 1250.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta de ahorro" },
      { id_cuenta_banco: "CTA-002", nombre_banco: "Interbank", dinero_cuenta: 420.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta corriente" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(1), id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", cantidad_presupuesto: 450.00, tipo_necesidad: "Necesidad basica" },
      { id_presupuestos: NumberInt(2), id_categoria: NumberInt(2), tipo_servicio_invertido: "Transporte y movilidad", cantidad_presupuesto: 180.00, tipo_necesidad: "Necesidad basica" },
      { id_presupuestos: NumberInt(3), id_categoria: NumberInt(6), tipo_servicio_invertido: "Entretenimiento y ocio", cantidad_presupuesto: 150.00, tipo_necesidad: "Deseo" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(1),
      transacciones_semanales: NumberInt(6),
      transacciones_mensuales: NumberInt(24)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(1),
        meta_ahorro: 3000.00,
        porcentaje_ahorro_semanal: 10.00,
        porcentaje_ahorro_mensual: 15.00,
        porcentaje_ahorro_anterior: 12.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(1),
      id_meta_ahorro: NumberInt(1),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 50.00,
      frecuencia: "Semanal"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(1),
      diagnostico_ahorro: "Buen habito inicial; conviene controlar gastos hormiga en ocio.",
      ratio_decimal: 18.50
    }
  },
  {
    _id: "45889911",
    nombre: "Carlos Paredes",
    edad: NumberInt(31),
    genero: "Masculino",
    ingreso_mensual_usuario: 3600.00,
    tipo_trabajo: "Analista de sistemas",
    cuentas: [
      { id_cuenta_banco: "CTA-003", nombre_banco: "BBVA", dinero_cuenta: 5400.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta Sueldo" },
      { id_cuenta_banco: "CTA-004", nombre_banco: "Scotiabank", dinero_cuenta: 2300.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta de ahorro" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(4), id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", cantidad_presupuesto: 900.00, tipo_necesidad: "Necesidad basica" },
      { id_presupuestos: NumberInt(5), id_categoria: NumberInt(4), tipo_servicio_invertido: "Educacion y cursos", cantidad_presupuesto: 500.00, tipo_necesidad: "Inversion personal" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(2),
      transacciones_semanales: NumberInt(8),
      transacciones_mensuales: NumberInt(32)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(2),
        meta_ahorro: 12000.00,
        porcentaje_ahorro_semanal: 18.00,
        porcentaje_ahorro_mensual: 25.00,
        porcentaje_ahorro_anterior: 20.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(2),
      id_meta_ahorro: NumberInt(2),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 300.00,
      frecuencia: "Mensual"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(2),
      diagnostico_ahorro: "Ahorro saludable y constante con buen margen mensual.",
      ratio_decimal: 26.40
    }
  },
  {
    _id: "42110099",
    nombre: "Lucia Quispe",
    edad: NumberInt(27),
    genero: "Femenino",
    ingreso_mensual_usuario: 2800.00,
    tipo_trabajo: "Contadora junior",
    cuentas: [
      { id_cuenta_banco: "CTA-005", nombre_banco: "BCP", dinero_cuenta: 3850.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta Sueldo" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(6), id_categoria: NumberInt(3), tipo_servicio_invertido: "Servicios basicos y luz/agua", cantidad_presupuesto: 280.00, tipo_necesidad: "Necesidad basica" },
      { id_presupuestos: NumberInt(7), id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", cantidad_presupuesto: 600.00, tipo_necesidad: "Ahorro" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(3),
      transacciones_semanales: NumberInt(5),
      transacciones_mensuales: NumberInt(20)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(3),
        meta_ahorro: 8000.00,
        porcentaje_ahorro_semanal: 15.00,
        porcentaje_ahorro_mensual: 22.00,
        porcentaje_ahorro_anterior: 19.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(3),
      id_meta_ahorro: NumberInt(3),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 200.00,
      frecuencia: "Quincenal"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(3),
      diagnostico_ahorro: "Equilibrio adecuado entre necesidades, ahorro y presupuesto.",
      ratio_decimal: 22.10
    }
  },
  {
    _id: "39887766",
    nombre: "Miguel Soto",
    edad: NumberInt(44),
    genero: "Masculino",
    ingreso_mensual_usuario: 5200.00,
    tipo_trabajo: "Jefe de operaciones",
    cuentas: [
      { id_cuenta_banco: "CTA-006", nombre_banco: "Interbank", dinero_cuenta: 8900.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta corriente" },
      { id_cuenta_banco: "CTA-007", nombre_banco: "BCP", dinero_cuenta: 1500.00, estado_actual_cuenta: "Inactiva", tipo_categoria_cuenta: "Cuenta de ahorro" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(8), id_categoria: NumberInt(8), tipo_servicio_invertido: "Vivienda y mantenimiento", cantidad_presupuesto: 1500.00, tipo_necesidad: "Necesidad basica" },
      { id_presupuestos: NumberInt(9), id_categoria: NumberInt(5), tipo_servicio_invertido: "Salud y farmacia", cantidad_presupuesto: 400.00, tipo_necesidad: "Salud" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(4),
      transacciones_semanales: NumberInt(9),
      transacciones_mensuales: NumberInt(36)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(4),
        meta_ahorro: 25000.00,
        porcentaje_ahorro_semanal: 20.00,
        porcentaje_ahorro_mensual: 30.00,
        porcentaje_ahorro_anterior: 28.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(4),
      id_meta_ahorro: NumberInt(4),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 600.00,
      frecuencia: "Mensual"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(4),
      diagnostico_ahorro: "Alta capacidad de ahorro, vigilar picos en vivienda.",
      ratio_decimal: 31.00
    }
  },
  {
    _id: "73445566",
    nombre: "Camila Rojas",
    edad: NumberInt(20),
    genero: "F",
    ingreso_mensual_usuario: 950.00,
    tipo_trabajo: "Asistente medio tiempo",
    cuentas: [
      { id_cuenta_banco: "CTA-008", nombre_banco: "BBVA", dinero_cuenta: 680.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta de ahorro" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(10), id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", cantidad_presupuesto: 300.00, tipo_necesidad: "Necesidad basica" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(5),
      transacciones_semanales: NumberInt(4),
      transacciones_mensuales: NumberInt(16)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(5),
        meta_ahorro: 1500.00,
        porcentaje_ahorro_semanal: 8.00,
        porcentaje_ahorro_mensual: 10.00,
        porcentaje_ahorro_anterior: 7.50
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(5),
      id_meta_ahorro: null,
      registrar_ahorro_automatico: false,
      modalidad: "Manual",
      monto_programado: 25.00,
      frecuencia: "Semanal"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(5),
      diagnostico_ahorro: "Margen ajustado por ingreso parcial; priorizar esenciales.",
      ratio_decimal: 11.20
    }
  },
  {
    _id: "28990044",
    nombre: "Jorge Huaman",
    edad: NumberInt(53),
    genero: "M",
    ingreso_mensual_usuario: 4100.00,
    tipo_trabajo: "Docente y consultor",
    cuentas: [
      { id_cuenta_banco: "CTA-009", nombre_banco: "Scotiabank", dinero_cuenta: 6100.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta Sueldo" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(11), id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", cantidad_presupuesto: 900.00, tipo_necesidad: "Ahorro" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(6),
      transacciones_semanales: NumberInt(5),
      transacciones_mensuales: NumberInt(22)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(6),
        meta_ahorro: 15000.00,
        porcentaje_ahorro_semanal: 14.00,
        porcentaje_ahorro_mensual: 20.00,
        porcentaje_ahorro_anterior: 18.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(6),
      id_meta_ahorro: NumberInt(6),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 350.00,
      frecuencia: "Mensual"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(6),
      diagnostico_ahorro: "Estabilidad financiera solida con metas bien encaminadas.",
      ratio_decimal: 24.80
    }
  },
  {
    _id: "71998822",
    nombre: "Andrea Paredes",
    edad: NumberInt(25),
    genero: "Femenino",
    ingreso_mensual_usuario: 3100.00,
    tipo_trabajo: "Disenadora UX/UI",
    cuentas: [
      { id_cuenta_banco: "CTA-010", nombre_banco: "BCP", dinero_cuenta: 2950.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta de ahorro" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(12), id_categoria: NumberInt(6), tipo_servicio_invertido: "Entretenimiento y ocio", cantidad_presupuesto: 350.00, tipo_necesidad: "Deseo" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(7),
      transacciones_semanales: NumberInt(7),
      transacciones_mensuales: NumberInt(28)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(7),
        meta_ahorro: 6500.00,
        porcentaje_ahorro_semanal: 12.00,
        porcentaje_ahorro_mensual: 18.00,
        porcentaje_ahorro_anterior: 15.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(7),
      id_meta_ahorro: NumberInt(7),
      registrar_ahorro_automatico: true,
      modalidad: "Automatico",
      monto_programado: 150.00,
      frecuencia: "Quincenal"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(7),
      diagnostico_ahorro: "Buen ritmo de ahorro; moderar compras no planificadas.",
      ratio_decimal: 19.75
    }
  },
  {
    _id: "46771122",
    nombre: "Diego Salazar",
    edad: NumberInt(36),
    genero: "Otro",
    ingreso_mensual_usuario: 4500.00,
    tipo_trabajo: "Desarrollador de software",
    cuentas: [
      { id_cuenta_banco: "CTA-011", nombre_banco: "Interbank", dinero_cuenta: 7200.00, estado_actual_cuenta: "Activa", tipo_categoria_cuenta: "Cuenta Sueldo" },
      { id_cuenta_banco: "CTA-012", nombre_banco: "BBVA", dinero_cuenta: 0.00, estado_actual_cuenta: "Bloqueada", tipo_categoria_cuenta: "Cuenta corriente" }
    ],
    presupuestos: [
      { id_presupuestos: NumberInt(13), id_categoria: NumberInt(4), tipo_servicio_invertido: "Educacion y cursos", cantidad_presupuesto: 700.00, tipo_necesidad: "Inversion personal" }
    ],
    transacciones_frecuentes: {
      id_transaccion_frecuente: NumberInt(8),
      transacciones_semanales: NumberInt(6),
      transacciones_mensuales: NumberInt(25)
    },
    metas_ahorro: [
      {
        id_meta_ahorro: NumberInt(8),
        meta_ahorro: 18000.00,
        porcentaje_ahorro_semanal: 16.00,
        porcentaje_ahorro_mensual: 24.00,
        porcentaje_ahorro_anterior: 21.00
      }
    ],
    funcion_automatica: {
      id_funcion: NumberInt(8),
      id_meta_ahorro: null,
      registrar_ahorro_automatico: false,
      modalidad: "Manual",
      monto_programado: 400.00,
      frecuencia: "Mensual"
    },
    diagnosticos: {
      id_diagnosticos: NumberInt(8),
      diagnostico_ahorro: "Buen nivel de ingresos; regularizar cuenta bloqueada.",
      ratio_decimal: 25.30
    }
  }
]);

db.Espacios_Compartidos.insertMany([
  {
    _id: NumberInt(1),
    nombre_espacio: "Hogar Mendoza",
    miembros: [
      { dni_usuario: "70112233", parentesco: "Hija" },
      { dni_usuario: "28990044", parentesco: "Padre" }
    ]
  },
  {
    _id: NumberInt(2),
    nombre_espacio: "Departamento Compartido Lima",
    miembros: [
      { dni_usuario: "70112233", parentesco: "Companera de departamento" },
      { dni_usuario: "71998822", parentesco: "Companera de departamento" },
      { dni_usuario: "45889911", parentesco: "Companero de departamento" }
    ]
  },
  {
    _id: NumberInt(3),
    nombre_espacio: "Fondo Familiar Soto",
    miembros: [
      { dni_usuario: "39887766", parentesco: "Administrador" },
      { dni_usuario: "42110099", parentesco: "Hermana" }
    ]
  },
  {
    _id: NumberInt(4),
    nombre_espacio: "Proyecto Viaje Cusco",
    miembros: [
      { dni_usuario: "45889911", parentesco: "Organizador" },
      { dni_usuario: "71998822", parentesco: "Integrante" },
      { dni_usuario: "46771122", parentesco: "Integrante" }
    ]
  }
]);

db.Transacciones.insertMany([
  { _id: NumberInt(1), dni_usuario: "70112233", id_cuenta_banco: "CTA-001", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 1400.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T09:00:00Z") },
  { _id: NumberInt(2), dni_usuario: "70112233", id_cuenta_banco: "CTA-001", id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 120.50, fecha_transaccion: new Date("2026-11-03T18:30:00Z") },
  { _id: NumberInt(3), dni_usuario: "70112233", id_cuenta_banco: "CTA-001", id_categoria: NumberInt(2), tipo_servicio_invertido: "Transporte y movilidad", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 35.00, fecha_transaccion: new Date("2026-11-05T08:15:00Z") },
  { _id: NumberInt(4), dni_usuario: "70112233", id_cuenta_banco: "CTA-002", id_categoria: NumberInt(6), tipo_servicio_invertido: "Entretenimiento y ocio", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 65.00, fecha_transaccion: new Date("2026-11-07T21:10:00Z") },
  { _id: NumberInt(5), dni_usuario: "45889911", id_cuenta_banco: "CTA-003", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 3600.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T08:00:00Z") },
  { _id: NumberInt(6), dni_usuario: "45889911", id_cuenta_banco: "CTA-003", id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 280.00, fecha_transaccion: new Date("2026-11-04T19:20:00Z") },
  { _id: NumberInt(7), dni_usuario: "45889911", id_cuenta_banco: "CTA-003", id_categoria: NumberInt(4), tipo_servicio_invertido: "Educacion y cursos", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 350.00, fecha_transaccion: new Date("2026-11-08T11:45:00Z") },
  { _id: NumberInt(8), dni_usuario: "45889911", id_cuenta_banco: "CTA-004", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 600.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-09T10:05:00Z") },
  { _id: NumberInt(9), dni_usuario: "42110099", id_cuenta_banco: "CTA-005", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 2800.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T08:30:00Z") },
  { _id: NumberInt(10), dni_usuario: "42110099", id_cuenta_banco: "CTA-005", id_categoria: NumberInt(3), tipo_servicio_invertido: "Servicios basicos y luz/agua", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 145.80, fecha_transaccion: new Date("2026-11-06T16:00:00Z") },
  { _id: NumberInt(11), dni_usuario: "39887766", id_cuenta_banco: "CTA-006", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 5200.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T07:45:00Z") },
  { _id: NumberInt(12), dni_usuario: "39887766", id_cuenta_banco: "CTA-006", id_categoria: NumberInt(8), tipo_servicio_invertido: "Vivienda y mantenimiento", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 1200.00, fecha_transaccion: new Date("2026-11-02T12:00:00Z") },
  { _id: NumberInt(13), dni_usuario: "39887766", id_cuenta_banco: "CTA-006", id_categoria: NumberInt(5), tipo_servicio_invertido: "Salud y farmacia", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 190.00, fecha_transaccion: new Date("2026-11-10T17:40:00Z") },
  { _id: NumberInt(14), dni_usuario: "73445566", id_cuenta_banco: "CTA-008", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 950.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-02T09:30:00Z") },
  { _id: NumberInt(15), dni_usuario: "73445566", id_cuenta_banco: "CTA-008", id_categoria: NumberInt(1), tipo_servicio_invertido: "Alimentacion y supermercado", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 85.40, fecha_transaccion: new Date("2026-11-05T13:15:00Z") },
  { _id: NumberInt(16), dni_usuario: "28990044", id_cuenta_banco: "CTA-009", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 4100.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T08:10:00Z") },
  { _id: NumberInt(17), dni_usuario: "28990044", id_cuenta_banco: "CTA-009", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 500.00, fecha_transaccion: new Date("2026-11-11T10:20:00Z") },
  { _id: NumberInt(18), dni_usuario: "71998822", id_cuenta_banco: "CTA-010", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 3100.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T09:15:00Z") },
  { _id: NumberInt(19), dni_usuario: "71998822", id_cuenta_banco: "CTA-010", id_categoria: NumberInt(6), tipo_servicio_invertido: "Entretenimiento y ocio", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 110.00, fecha_transaccion: new Date("2026-11-12T20:00:00Z") },
  { _id: NumberInt(20), dni_usuario: "46771122", id_cuenta_banco: "CTA-011", id_categoria: NumberInt(7), tipo_servicio_invertido: "Ahorro e inversion", monto_ingreso_transaccion: 4500.00, monto_salida_transaccion: 0.00, fecha_transaccion: new Date("2026-11-01T08:00:00Z") },
  { _id: NumberInt(21), dni_usuario: "46771122", id_cuenta_banco: "CTA-011", id_categoria: NumberInt(4), tipo_servicio_invertido: "Educacion y cursos", monto_ingreso_transaccion: 0.00, monto_salida_transaccion: 420.00, fecha_transaccion: new Date("2026-11-13T15:50:00Z") }
]);

db.Historial.insertMany([
  { _id: NumberInt(1), dni_usuario: "70112233", historial_financiero_semanal: 280.00, historial_financiero_mensual: 1120.00 },
  { _id: NumberInt(2), dni_usuario: "45889911", historial_financiero_semanal: 850.00, historial_financiero_mensual: 3400.00 },
  { _id: NumberInt(3), dni_usuario: "42110099", historial_financiero_semanal: 620.00, historial_financiero_mensual: 2480.00 },
  { _id: NumberInt(4), dni_usuario: "39887766", historial_financiero_semanal: 1150.00, historial_financiero_mensual: 4600.00 },
  { _id: NumberInt(5), dni_usuario: "73445566", historial_financiero_semanal: 180.00, historial_financiero_mensual: 720.00 },
  { _id: NumberInt(6), dni_usuario: "28990044", historial_financiero_semanal: 790.00, historial_financiero_mensual: 3160.00 },
  { _id: NumberInt(7), dni_usuario: "71998822", historial_financiero_semanal: 640.00, historial_financiero_mensual: 2560.00 },
  { _id: NumberInt(8), dni_usuario: "46771122", historial_financiero_semanal: 920.00, historial_financiero_mensual: 3680.00 }
]);

db.Notificaciones.insertMany([
  { _id: NumberInt(1), dni_usuario: "70112233", notificacion: "Se registro tu ahorro automatico semanal de S/ 50.00.", fecha_envio: new Date("2026-11-05T09:00:00Z") },
  { _id: NumberInt(2), dni_usuario: "45889911", notificacion: "Alcanzaste el 60% de tu presupuesto de Educacion y cursos.", fecha_envio: new Date("2026-11-08T12:00:00Z") },
  { _id: NumberInt(3), dni_usuario: "42110099", notificacion: "Tu meta de ahorro mensual va segun lo programado.", fecha_envio: new Date("2026-11-09T10:30:00Z") },
  { _id: NumberInt(4), dni_usuario: "39887766", notificacion: "Se detecto una salida alta en Vivienda y mantenimiento.", fecha_envio: new Date("2026-11-02T12:15:00Z") },
  { _id: NumberInt(5), dni_usuario: "73445566", notificacion: "Recuerda activar el ahorro automatico para avanzar mas rapido.", fecha_envio: new Date("2026-11-06T14:00:00Z") },
  { _id: NumberInt(6), dni_usuario: "28990044", notificacion: "Abono mensual registrado en tu cuenta sueldo.", fecha_envio: new Date("2026-11-01T08:15:00Z") },
  { _id: NumberInt(7), dni_usuario: "71998822", notificacion: "Nuevo gasto registrado en Entretenimiento y ocio.", fecha_envio: new Date("2026-11-12T20:05:00Z") },
  { _id: NumberInt(8), dni_usuario: "46771122", notificacion: "Tienes una cuenta bloqueada; revisa su estado antes de operar.", fecha_envio: new Date("2026-11-13T16:00:00Z") }
]);