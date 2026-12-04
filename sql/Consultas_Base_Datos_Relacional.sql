/*Meta de ahorro, porcentajes y ahorro estimado mensual por usuario*/

SELECT
    u.dni,
    u.nombre,
    u.ingreso_mensual_usuario,
    m.meta_ahorro,
    m.porcentaje_ahorro_mensual,
    CAST(u.ingreso_mensual_usuario * (m.porcentaje_ahorro_mensual / 100.0) AS DECIMAL(12,2)) AS ahorro_mensual_estimado,
    m.porcentaje_ahorro_anterior,
    (m.porcentaje_ahorro_mensual - m.porcentaje_ahorro_anterior) AS variacion_porcentaje
FROM Usuarios u
INNER JOIN Metas_de_ahorro m
    ON u.dni = m.dni_usuario
ORDER BY ahorro_mensual_estimado DESC;

/*Reglas de ahorro automático y monto programado de cada persona*/

SELECT
    u.dni,
    u.nombre,
    m.meta_ahorro,
    fa.modalidad,
    fa.frecuencia,
    fa.monto_programado,
    CASE
        WHEN fa.registrar_ahorro_automatico = 1 THEN 'Activo'
        ELSE 'Desactivado'
    END AS estado_ahorro_automatico
FROM Usuarios u
LEFT JOIN Funciones_Automaticas fa
    ON u.dni = fa.dni_usuario
LEFT JOIN Metas_de_ahorro m
    ON fa.id_meta_ahorro = m.id_meta_ahorro
ORDER BY u.nombre;

/*<Diagnóstico de ahorro y ratio por usuario*/

SELECT
    u.dni,
    u.nombre,
    d.ratio_decimal,
    m.meta_ahorro,
    d.diagnostico_ahorro
FROM Usuarios u
INNER JOIN Diagnosticos d
    ON u.dni = d.dni_usuario
LEFT JOIN Metas_de_ahorro m
    ON u.dni = m.dni_usuario
ORDER BY d.ratio_decimal DESC;


/*Movimientos de ahorro e inversión por usuario*/

SELECT
    u.dni,
    u.nombre,
    c.tipo_servicio_invertido AS categoria_ahorro,
    COUNT(t.numero_transaccion) AS movimientos_ahorro,
    SUM(t.monto_ingreso_transaccion) AS total_aportado_ahorro,
    SUM(t.monto_salida_transaccion) AS total_retirado_ahorro,
    SUM(t.monto_ingreso_transaccion - t.monto_salida_transaccion) AS ahorro_neto_registrado
FROM Usuarios u
INNER JOIN Cuentas_Bancarias cb
    ON u.dni = cb.dni_usuario
INNER JOIN Transacciones t
    ON cb.id_cuenta_banco = t.id_cuenta_banco
INNER JOIN Categorias c
    ON t.id_categoria = c.id_categoria
WHERE c.tipo_servicio_invertido = 'Ahorro e inversion'
GROUP BY
    u.dni,
    u.nombre,
    c.tipo_servicio_invertido
ORDER BY ahorro_neto_registrado DESC;

/*Consulta básica con agregación: Total de ingresos y salidas por cuenta*/
SELECT
    id_cuenta_banco,
    COUNT(*) AS total_transacciones,
    SUM(monto_ingreso_transaccion) AS total_ingresos,
    SUM(monto_salida_transaccion) AS total_salidas
FROM Transacciones
GROUP BY id_cuenta_banco
ORDER BY id_cuenta_banco;
