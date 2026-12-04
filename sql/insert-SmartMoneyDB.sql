INSERT INTO Usuarios (dni, nombre, edad, genero, ingreso_mensual_usuario, tipo_trabajo) VALUES
('70112233', 'Valeria Mendoza', 22, 'Femenino', 1400.00, 'Estudiante universitario y practicante'),
('45889911', 'Carlos Paredes', 31, 'Masculino', 3600.00, 'Analista de sistemas'),
('42110099', 'Lucia Quispe', 27, 'Femenino', 2800.00, 'Contadora junior'),
('39887766', 'Miguel Soto', 44, 'Masculino', 5200.00, 'Jefe de operaciones'),
('73445566', 'Camila Rojas', 20, 'F', 950.00, 'Asistente medio tiempo'),
('28990044', 'Jorge Huaman', 53, 'M', 4100.00, 'Docente y consultor'),
('71998822', 'Andrea Paredes', 25, 'Femenino', 3100.00, 'Disenadora UX/UI'),
('46771122', 'Diego Salazar', 36, 'Otro', 4500.00, 'Desarrollador de software');
GO

INSERT INTO Categorias (id_categoria, tipo_servicio_invertido) VALUES
(1, 'Alimentacion y supermercado'),
(2, 'Transporte y movilidad'),
(3, 'Servicios basicos y luz/agua'),
(4, 'Educacion y cursos'),
(5, 'Salud y farmacia'),
(6, 'Entretenimiento y ocio'),
(7, 'Ahorro e inversion'),
(8, 'Vivienda y mantenimiento');
GO

INSERT INTO Espacios_Compartidos (nombre_espacio) VALUES
('Hogar Mendoza'),
('Departamento Compartido Lima'),
('Fondo Familiar Soto'),
('Proyecto Viaje Cusco');
GO

INSERT INTO Cuentas_Bancarias (id_cuenta_banco, dni_usuario, nombre_banco, dinero_cuenta, estado_actual_cuenta, tipo_categoria_cuenta) VALUES
('CTA-001', '70112233', 'BCP', 1250.00, 'Activa', 'Cuenta de ahorros'),
('CTA-002', '70112233', 'Interbank', 420.00, 'Activa', 'Cuenta corriente'),
('CTA-003', '45889911', 'BBVA', 5400.00, 'Activa', 'Cuenta Sueldo'),
('CTA-004', '45889911', 'Scotiabank', 2300.00, 'Activa', 'Cuenta de ahorros'),
('CTA-005', '42110099', 'BCP', 3850.00, 'Activa', 'Cuenta Sueldo'),
('CTA-006', '39887766', 'Interbank', 8900.00, 'Activa', 'Cuenta corriente'),
('CTA-007', '39887766', 'BCP', 1500.00, 'Inactiva', 'Cuenta de ahorros'),
('CTA-008', '73445566', 'BBVA', 680.00, 'Activa', 'Cuenta de ahorros'),
('CTA-009', '28990044', 'Scotiabank', 6100.00, 'Activa', 'Cuenta Sueldo'),
('CTA-010', '71998822', 'BCP', 2950.00, 'Activa', 'Cuenta de ahorros'),
('CTA-011', '46771122', 'Interbank', 7200.00, 'Activa', 'Cuenta Sueldo'),
('CTA-012', '46771122', 'BBVA', 0.00, 'Bloqueada', 'Cuenta corriente');
GO

INSERT INTO Presupuestos (dni_usuario, id_categoria, cantidad_presupuesto, tipo_necesidad) VALUES
('70112233', 1, 450.00, 'Necesidad basica'),
('70112233', 2, 180.00, 'Necesidad basica'),
('70112233', 6, 150.00, 'Deseo'),
('45889911', 1, 900.00, 'Necesidad basica'),
('45889911', 4, 500.00, 'Inversion personal'),
('42110099', 3, 280.00, 'Necesidad basica'),
('42110099', 7, 600.00, 'Ahorro'),
('39887766', 8, 1500.00, 'Necesidad basica'),
('39887766', 5, 400.00, 'Salud'),
('73445566', 1, 300.00, 'Necesidad basica'),
('28990044', 7, 900.00, 'Ahorro'),
('71998822', 6, 350.00, 'Deseo'),
('46771122', 4, 700.00, 'Inversion personal');
GO

INSERT INTO Transacciones_Frecuentes (dni_usuario, transacciones_semanales, transacciones_mensuales) VALUES
('70112233', 6, 24),
('45889911', 8, 32),
('42110099', 5, 20),
('39887766', 9, 36),
('73445566', 4, 16),
('28990044', 5, 22),
('71998822', 7, 28),
('46771122', 6, 25);
GO

INSERT INTO Metas_de_ahorro (dni_usuario, meta_ahorro, porcentaje_ahorro_semanal, porcentaje_ahorro_mensual, porcentaje_ahorro_anterior) VALUES
('70112233', 3000.00, 10.00, 15.00, 12.00),
('45889911', 12000.00, 18.00, 25.00, 20.00),
('42110099', 8000.00, 15.00, 22.00, 19.00),
('39887766', 25000.00, 20.00, 30.00, 28.00),
('73445566', 1500.00, 8.00, 10.00, 7.50),
('28990044', 15000.00, 14.00, 20.00, 18.00),
('71998822', 6500.00, 12.00, 18.00, 15.00),
('46771122', 18000.00, 16.00, 24.00, 21.00);
GO

INSERT INTO Usuarios_Espacios (dni_usuario, id_espacio, parentesco) VALUES
('70112233', 1, 'Hija'),
('28990044', 1, 'Padre'),
('70112233', 2, 'Companera de departamento'),
('71998822', 2, 'Companera de departamento'),
('45889911', 2, 'Companero de departamento'),
('39887766', 3, 'Administrador'),
('42110099', 3, 'Hermana'),
('45889911', 4, 'Organizador'),
('71998822', 4, 'Integrante'),
('46771122', 4, 'Integrante');
GO

INSERT INTO Funciones_Automaticas (id_meta_ahorro, dni_usuario, registrar_ahorro_automatico, modalidad, monto_programado, frecuencia) VALUES
(1, '70112233', 1, 'Automatico', 50.00, 'Semanal'),
(2, '45889911', 1, 'Automatico', 300.00, 'Mensual'),
(3, '42110099', 1, 'Automatico', 200.00, 'Quincenal'),
(4, '39887766', 1, 'Automatico', 600.00, 'Mensual'),
(NULL, '73445566', 0, 'Manual', 25.00, 'Semanal'),
(6, '28990044', 1, 'Automatico', 350.00, 'Mensual'),
(7, '71998822', 1, 'Automatico', 150.00, 'Quincenal'),
(8, '46771122', 0, 'Manual', 400.00, 'Mensual');
GO

INSERT INTO Transacciones (id_cuenta_banco, id_categoria, monto_ingreso_transaccion, monto_salida_transaccion, fecha_transaccion) VALUES
('CTA-001', 7, 1400.00, 0.00, '2026-11-01 09:00:00'),
('CTA-001', 1, 0.00, 120.50, '2026-11-03 18:30:00'),
('CTA-001', 2, 0.00, 35.00, '2026-11-05 08:15:00'),
('CTA-002', 6, 0.00, 65.00, '2026-11-07 21:10:00'),
('CTA-003', 7, 3600.00, 0.00, '2026-11-01 08:00:00'),
('CTA-003', 1, 0.00, 280.00, '2026-11-04 19:20:00'),
('CTA-003', 4, 0.00, 350.00, '2026-11-08 11:45:00'),
('CTA-004', 7, 600.00, 0.00, '2026-11-09 10:05:00'),
('CTA-005', 7, 2800.00, 0.00, '2026-11-01 08:30:00'),
('CTA-005', 3, 0.00, 145.80, '2026-11-06 16:00:00'),
('CTA-006', 7, 5200.00, 0.00, '2026-11-01 07:45:00'),
('CTA-006', 8, 0.00, 1200.00, '2026-11-02 12:00:00'),
('CTA-006', 5, 0.00, 190.00, '2026-11-10 17:40:00'),
('CTA-008', 7, 950.00, 0.00, '2026-11-02 09:30:00'),
('CTA-008', 1, 0.00, 85.40, '2026-11-05 13:15:00'),
('CTA-009', 7, 4100.00, 0.00, '2026-11-01 08:10:00'),
('CTA-009', 7, 0.00, 500.00, '2026-11-11 10:20:00'),
('CTA-010', 7, 3100.00, 0.00, '2026-11-01 09:15:00'),
('CTA-010', 6, 0.00, 110.00, '2026-11-12 20:00:00'),
('CTA-011', 7, 4500.00, 0.00, '2026-11-01 08:00:00'),
('CTA-011', 4, 0.00, 420.00, '2026-11-13 15:50:00');
GO

INSERT INTO Historial (dni_usuario, historial_financiero_semanal, historial_financiero_mensual) VALUES
('70112233', 280.00, 1120.00),
('45889911', 850.00, 3400.00),
('42110099', 620.00, 2480.00),
('39887766', 1150.00, 4600.00),
('73445566', 180.00, 720.00),
('28990044', 790.00, 3160.00),
('71998822', 640.00, 2560.00),
('46771122', 920.00, 3680.00);
GO

INSERT INTO Notificaciones (dni_usuario, notificacion) VALUES
('70112233', 'Se registro tu ahorro automatico semanal de S/ 50.00.'),
('45889911', 'Alcanzaste el 60% de tu presupuesto de Educacion y cursos.'),
('42110099', 'Tu meta de ahorro mensual va segun lo programado.'),
('39887766', 'Se detecto una salida alta en Vivienda y mantenimiento.'),
('73445566', 'Recuerda activar el ahorro automatico para avanzar mas rapido.'),
('28990044', 'Abono mensual registrado en tu cuenta sueldo.'),
('71998822', 'Nuevo gasto registrado en Entretenimiento y ocio.'),
('46771122', 'Tienes una cuenta bloqueada; revisa su estado antes de operar.');
GO

INSERT INTO Diagnosticos (dni_usuario, diagnostico_ahorro, ratio_decimal) VALUES
('70112233', 'Buen habito inicial; conviene controlar gastos hormiga en ocio.', 18.50),
('45889911', 'Ahorro saludable y constante con buen margen mensual.', 26.40),
('42110099', 'Equilibrio adecuado entre necesidades, ahorro y presupuesto.', 22.10),
('39887766', 'Alta capacidad de ahorro, vigilar picos en vivienda.', 31.00),
('73445566', 'Margen ajustado por ingreso parcial; priorizar esenciales.', 11.20),
('28990044', 'Estabilidad financiera solida con metas bien encaminadas.', 24.80),
('71998822', 'Buen ritmo de ahorro; moderar compras no planificadas.', 19.75),
('46771122', 'Buen nivel de ingresos; regularizar cuenta bloqueada.', 25.30);
GO
