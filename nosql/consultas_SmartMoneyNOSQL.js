use('SmartMoneyNOSQL');

function resumenFinancieroPorUsuario() {
  return db.Transacciones.aggregate([
    { $group: {
        _id: "$dni_usuario",
        total_ingresos: { $sum: "$monto_ingreso_transaccion" },
        total_gastos: { $sum: "$monto_salida_transaccion" },
        num_transacciones: { $sum: 1 }
    } },
    { $lookup: { from: "Usuarios", localField: "_id", foreignField: "_id", as: "usuario" } },
    { $unwind: "$usuario" },
    { $addFields: { balance: { $subtract: ["$total_ingresos", "$total_gastos"] } } },
    { $project: {
        _id: 0,
        dni: "$_id",
        nombre: "$usuario.nombre",
        total_ingresos: { $round: ["$total_ingresos", 2] },
        total_gastos: { $round: ["$total_gastos", 2] },
        balance: { $round: ["$balance", 2] },
        porcentaje_gastado: {
          $cond: [{ $gt: ["$total_ingresos", 0] },
            { $round: [{ $multiply: [{ $divide: ["$total_gastos", "$total_ingresos"] }, 100] }, 2] }, 0]
        },
        porcentaje_ahorrado: {
          $cond: [{ $gt: ["$total_ingresos", 0] },
            { $round: [{ $multiply: [{ $divide: ["$balance", "$total_ingresos"] }, 100] }, 2] }, 0]
        },
        num_transacciones: 1
    } },
    { $sort: { porcentaje_gastado: -1 } }
  ]).toArray();
}

function movimientosPorSemana() {
  return db.Transacciones.aggregate([
    { $group: {
        _id: { $isoWeek: "$fecha_transaccion" },
        total_ingresos: { $sum: "$monto_ingreso_transaccion" },
        total_gastos: { $sum: "$monto_salida_transaccion" },
        num_transacciones: { $sum: 1 }
    } },
    { $project: {
        _id: 0,
        semana_iso: "$_id",
        total_ingresos: { $round: ["$total_ingresos", 2] },
        total_gastos: { $round: ["$total_gastos", 2] },
        balance: { $round: [{ $subtract: ["$total_ingresos", "$total_gastos"] }, 2] },
        num_transacciones: 1
    } },
    { $sort: { semana_iso: 1 } }
  ]).toArray();
}

function gastoPorCategoria() {
  return db.Transacciones.aggregate([
    { $match: { monto_salida_transaccion: { $gt: 0 } } },
    { $group: {
        _id: "$tipo_servicio_invertido",
        total_gastado: { $sum: "$monto_salida_transaccion" },
        promedio_por_transaccion: { $avg: "$monto_salida_transaccion" },
        cantidad_transacciones: { $sum: 1 }
    } },
    { $project: {
        _id: 0,
        categoria: "$_id",
        total_gastado: { $round: ["$total_gastado", 2] },
        promedio_por_transaccion: { $round: ["$promedio_por_transaccion", 2] },
        cantidad_transacciones: 1
    } },
    { $sort: { total_gastado: -1 } }
  ]).toArray();
}

function gastosHormiga(montoMaximo = 100) {
  return db.Transacciones.aggregate([
    { $match: { monto_salida_transaccion: { $gt: 0, $lte: montoMaximo } } },
    { $group: {
        _id: "$dni_usuario",
        cantidad_gastos: { $sum: 1 },
        total_hormiga: { $sum: "$monto_salida_transaccion" },
        categorias: { $addToSet: "$tipo_servicio_invertido" }
    } },
    { $lookup: { from: "Usuarios", localField: "_id", foreignField: "_id", as: "usuario" } },
    { $unwind: "$usuario" },
    { $project: {
        _id: 0,
        usuario: "$usuario.nombre",
        cantidad_gastos: 1,
        total_hormiga: { $round: ["$total_hormiga", 2] },
        porcentaje_del_ingreso: {
          $round: [{ $multiply: [{ $divide: ["$total_hormiga", "$usuario.ingreso_mensual_usuario"] }, 100] }, 2]
        },
        categorias: 1
    } },
    { $sort: { total_hormiga: -1 } }
  ]).toArray();
}

function presupuestosEnRiesgo(umbralPorcentaje = 50) {
  return db.Usuarios.aggregate([
    { $unwind: "$presupuestos" },
    { $lookup: {
        from: "Transacciones",
        let: { dni: "$_id", cat: "$presupuestos.id_categoria" },
        pipeline: [
          { $match: { $expr: { $and: [
              { $eq: ["$dni_usuario", "$$dni"] },
              { $eq: ["$id_categoria", "$$cat"] }
          ] } } },
          { $group: { _id: null, gasto: { $sum: "$monto_salida_transaccion" } } }
        ],
        as: "gastos"
    } },
    { $addFields: { gasto_real: { $ifNull: [{ $arrayElemAt: ["$gastos.gasto", 0] }, 0] } } },
    { $project: {
        _id: 0,
        usuario: "$nombre",
        categoria: "$presupuestos.tipo_servicio_invertido",
        presupuesto: "$presupuestos.cantidad_presupuesto",
        gasto_real: 1,
        porcentaje_usado: {
          $round: [{ $multiply: [{ $divide: ["$gasto_real", "$presupuestos.cantidad_presupuesto"] }, 100] }, 2]
        }
    } },
    { $match: { porcentaje_usado: { $gte: umbralPorcentaje } } },
    { $sort: { porcentaje_usado: -1 } }
  ]).toArray();
}

function distribucionPresupuestoPorNecesidad() {
  return db.Usuarios.aggregate([
    { $unwind: "$presupuestos" },
    { $group: {
        _id: "$presupuestos.tipo_necesidad",
        total_presupuestado: { $sum: "$presupuestos.cantidad_presupuesto" },
        cantidad_presupuestos: { $sum: 1 },
        usuarios: { $addToSet: "$_id" }
    } },
    { $group: {
        _id: null,
        total_general: { $sum: "$total_presupuestado" },
        grupos: { $push: {
          tipo_necesidad: "$_id",
          total_presupuestado: "$total_presupuestado",
          cantidad_presupuestos: "$cantidad_presupuestos",
          usuarios_distintos: { $size: "$usuarios" }
        } }
    } },
    { $unwind: "$grupos" },
    { $project: {
        _id: 0,
        tipo_necesidad: "$grupos.tipo_necesidad",
        total_presupuestado: "$grupos.total_presupuestado",
        cantidad_presupuestos: "$grupos.cantidad_presupuestos",
        usuarios_distintos: "$grupos.usuarios_distintos",
        porcentaje_del_total: {
          $round: [{ $multiply: [{ $divide: ["$grupos.total_presupuestado", "$total_general"] }, 100] }, 2]
        }
    } },
    { $sort: { total_presupuestado: -1 } }
  ]).toArray();
}

function espaciosCompartidosConIngreso() {
  return db.Espacios_Compartidos.aggregate([
    { $unwind: "$miembros" },
    { $lookup: { from: "Usuarios", localField: "miembros.dni_usuario", foreignField: "_id", as: "usuario" } },
    { $unwind: "$usuario" },
    { $group: {
        _id: "$nombre_espacio",
        total_miembros: { $sum: 1 },
        ingreso_conjunto: { $sum: "$usuario.ingreso_mensual_usuario" },
        miembros: { $push: { nombre: "$usuario.nombre", parentesco: "$miembros.parentesco" } }
    } },
    { $sort: { total_miembros: -1, ingreso_conjunto: -1 } }
  ]).toArray();
}

function estadoCuentaPersonalizado(dni = null) {
  const filtro = dni ? [{ $match: { _id: dni } }] : [];
  return db.Usuarios.aggregate([
    ...filtro,
    { $lookup: { from: "Notificaciones", localField: "_id", foreignField: "dni_usuario", as: "avisos" } },
    { $project: {
        _id: 0,
        dni: "$_id",
        nombre: 1,
        saldo_total: { $sum: "$cuentas.dinero_cuenta" },
        cuentas_activas: {
          $size: { $filter: { input: "$cuentas", as: "c", cond: { $eq: ["$$c.estado_actual_cuenta", "Activa"] } } }
        },
        ratio_ahorro: "$diagnosticos.ratio_decimal",
        diagnostico: "$diagnosticos.diagnostico_ahorro",
        notificaciones: "$avisos.notificacion"
    } },
    { $sort: { ratio_ahorro: -1 } }
  ]).toArray();
}

function cuentasConProblemas(estados = ["Inactiva", "Bloqueada", "Cerrada", "Embargada"]) {
  return db.Usuarios.aggregate([
    { $match: { "cuentas.estado_actual_cuenta": { $in: estados } } },
    { $project: {
        _id: 0,
        dni: "$_id",
        nombre: 1,
        cuentas_con_problema: {
          $filter: {
            input: "$cuentas",
            as: "c",
            cond: { $in: ["$$c.estado_actual_cuenta", estados] }
          }
        }
    } }
  ]).toArray();
}

function saldoPorBanco() {
  return db.Usuarios.aggregate([
    { $unwind: "$cuentas" },
    { $match: { "cuentas.estado_actual_cuenta": "Activa" } },
    { $group: {
        _id: "$cuentas.nombre_banco",
        cuentas_activas: { $sum: 1 },
        saldo_total: { $sum: "$cuentas.dinero_cuenta" },
        saldo_promedio: { $avg: "$cuentas.dinero_cuenta" }
    } },
    { $project: {
        _id: 0,
        banco: "$_id",
        cuentas_activas: 1,
        saldo_total: { $round: ["$saldo_total", 2] },
        saldo_promedio: { $round: ["$saldo_promedio", 2] }
    } },
    { $sort: { saldo_total: -1 } }
  ]).toArray();
}

function usuariosConFrecuenciaAlta() {
  return db.Usuarios.aggregate([
    { $group: {
        _id: null,
        promedio: { $avg: "$transacciones_frecuentes.transacciones_mensuales" },
        usuarios: { $push: {
          nombre: "$nombre",
          mensuales: "$transacciones_frecuentes.transacciones_mensuales",
          semanales: "$transacciones_frecuentes.transacciones_semanales"
        } }
    } },
    { $unwind: "$usuarios" },
    { $match: { $expr: { $gt: ["$usuarios.mensuales", "$promedio"] } } },
    { $project: {
        _id: 0,
        usuario: "$usuarios.nombre",
        transacciones_mensuales: "$usuarios.mensuales",
        transacciones_semanales: "$usuarios.semanales",
        promedio_general: { $round: ["$promedio", 2] }
    } },
    { $sort: { transacciones_mensuales: -1 } }
  ]).toArray();
}

function perfilFinancieroPorRangoEdad() {
  return db.Usuarios.aggregate([
    { $bucket: {
        groupBy: "$edad",
        boundaries: [18, 25, 35, 45, 66],
        default: "otros",
        output: {
          cantidad_usuarios: { $sum: 1 },
          ingreso_promedio: { $avg: "$ingreso_mensual_usuario" },
          ratio_ahorro_promedio: { $avg: "$diagnosticos.ratio_decimal" },
          usuarios: { $push: "$nombre" }
        }
    } },
    { $project: {
        _id: 0,
        rango_edad: { $switch: {
          branches: [
            { case: { $eq: ["$_id", 18] }, then: "18-24" },
            { case: { $eq: ["$_id", 25] }, then: "25-34" },
            { case: { $eq: ["$_id", 35] }, then: "35-44" },
            { case: { $eq: ["$_id", 45] }, then: "45-65" }
          ],
          default: "otros"
        } },
        cantidad_usuarios: 1,
        ingreso_promedio: { $round: ["$ingreso_promedio", 2] },
        ratio_ahorro_promedio: { $round: ["$ratio_ahorro_promedio", 2] },
        usuarios: 1
    } }
  ]).toArray();
}

resumenFinancieroPorUsuario();
movimientosPorSemana();
gastoPorCategoria();
gastosHormiga();
presupuestosEnRiesgo();
distribucionPresupuestoPorNecesidad();
espaciosCompartidosConIngreso();
estadoCuentaPersonalizado();
cuentasConProblemas();
saldoPorBanco();
usuariosConFrecuenciaAlta();
perfilFinancieroPorRangoEdad();

