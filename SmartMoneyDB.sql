CREATE DATABASE SmartMoneyDB
GO

USE SmartMoneyDB
GO

CREATE TABLE Usuarios (
dni VARCHAR(8),
nombre VARCHAR(30) NOT NULL,
edad INT NOT NULL,
genero VARCHAR(20) NOT NULL,
ingreso_mensual_usuario DECIMAL(12,2) NOT NULL DEFAULT 0.00,
tipo_trabajo VARCHAR(100) NOT NULL,
CONSTRAINT PK_Usuarios PRIMARY KEY (dni),
CONSTRAINT CK_edad_user CHECK (edad BETWEEN 18 AND 65),
CONSTRAINT CK_ingresos CHECK (ingreso_mensual_usuario>=0),
CONSTRAINT CK_genero_user CHECK(genero IN('Masculino','Femenino','F','M','Otro'))
);
GO

CREATE TABLE Cuentas_Bancarias(
id_cuenta_banco VARCHAR(20),
dni_usuario VARCHAR(8) NOT NULL,
nombre_banco VARCHAR(100) NOT NULL,
dinero_cuenta DECIMAL(12,2) NOT NULL DEFAULT 0.00,
estado_actual_cuenta VARCHAR(20) NOT NULL,
tipo_categoria_cuenta VARCHAR(30) NOT NULL,
CONSTRAINT PK_CuentasBan PRIMARY KEY (id_cuenta_banco),
CONSTRAINT FK_Cuentas_Usuarios FOREIGN KEY(dni_usuario) REFERENCES Usuarios(dni) ON UPDATE CASCADE,
CONSTRAINT CK_estado CHECK (estado_actual_cuenta IN('Activa','Inactiva','Bloqueada','Cerrada','Embargada')),
CONSTRAINT CK_tipo CHECK (tipo_categoria_cuenta IN('Cuenta de ahorros','Cuenta corriente','Cuenta Sueldo')),
CONSTRAINT CK_dinero CHECK (dinero_cuenta>=0)
);
GO

CREATE TABLE Categorias(
id_categoria INT,
tipo_servicio_invertido VARCHAR(50) NOT NULL,
CONSTRAINT PK_Categoria PRIMARY KEY (id_categoria)
);
GO

CREATE TABLE Transacciones(
numero_transaccion INT IDENTITY (1,1),
id_cuenta_banco VARCHAR(20) NOT NULL,
id_categoria INT NOT NULL,
monto_ingreso_transaccion DECIMAL(12,2) DEFAULT 0.00 NOT NULL,
monto_salida_transaccion DECIMAL(12,2) DEFAULT 0.00 NOT NULL,
fecha_transaccion DATETIME NOT NULL,
CONSTRAINT PK_Transacciones PRIMARY KEY (numero_transaccion),
CONSTRAINT FK_Transacciones_Cuentas FOREIGN KEY (id_cuenta_banco) REFERENCES Cuentas_Bancarias (id_cuenta_banco) ON UPDATE CASCADE,
CONSTRAINT FK_Transacciones_Categorias FOREIGN KEY (id_categoria) REFERENCES Categorias (id_categoria) ON UPDATE CASCADE,
CONSTRAINT CK_monto CHECK (monto_ingreso_transaccion>=0 AND monto_salida_transaccion>=0 AND NOT (monto_ingreso_transaccion > 0 AND monto_salida_transaccion > 0))
);
GO

CREATE TABLE Presupuestos(
id_presupuestos INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
id_categoria INT NOT NULL,
cantidad_presupuesto DECIMAL(12,2) DEFAULT 0.00 NOT NULL,
tipo_necesidad VARCHAR(50) NOT NULL,
CONSTRAINT PK_Presupuesto PRIMARY KEY (id_presupuestos),
CONSTRAINT FK_Presupuestos_Categoria FOREIGN KEY (id_categoria) REFERENCES Categorias (id_categoria) ON UPDATE CASCADE,
CONSTRAINT Presupuestos_usuarios FOREIGN KEY (dni_usuario) REFERENCES Usuarios (dni) ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT CK_cant CHECK (cantidad_presupuesto>=0)
);
GO

CREATE TABLE Transacciones_Frecuentes(
id_transaccion_frecuente INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
transacciones_semanales INT NOT NULL DEFAULT 0,
transacciones_mensuales INT NOT NULL DEFAULT 0,
CONSTRAINT PK_trans_frecuentes PRIMARY KEY (id_transaccion_frecuente),
CONSTRAINT FK_Transacciones_frecuentes_usuarios FOREIGN KEY (dni_usuario) REFERENCES Usuarios(dni) ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT CK_trans CHECK (transacciones_semanales>=0 AND transacciones_mensuales>=0) 
);
GO

CREATE TABLE Metas_de_ahorro(
id_meta_ahorro INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
meta_ahorro DECIMAL(12,2) DEFAULT 0.00 NOT NULL,
porcentaje_ahorro_semanal DECIMAL (5,2) NOT NULL,
porcentaje_ahorro_mensual DECIMAL(5,2) NOT NULL,
porcentaje_ahorro_anterior DECIMAL(5,2) NOT NULL,
CONSTRAINT PK_metas PRIMARY KEY (id_meta_ahorro),
CONSTRAINT FK_MetasAhorro_usuarios FOREIGN KEY (dni_usuario) REFERENCES Usuarios (dni) ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT CK_porc1 CHECK (porcentaje_ahorro_semanal BETWEEN 0 AND 100),
CONSTRAINT CK_porc2 CHECK (porcentaje_ahorro_mensual BETWEEN 0 AND 100),
CONSTRAINT CK_porc3 CHECK (porcentaje_ahorro_anterior BETWEEN 0 AND 100)
);
GO

CREATE TABLE Historial(
id_historial INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
historial_financiero_semanal DECIMAL(12,2) NOT NULL DEFAULT 0.00,
historial_financiero_mensual DECIMAL(12,2) NOT NULL DEFAULT 0.00,
CONSTRAINT PK_historial PRIMARY KEY (id_historial),
CONSTRAINT FK_Historial_usuarios FOREIGN KEY (dni_usuario) REFERENCES Usuarios (dni) ON UPDATE CASCADE,
CONSTRAINT CK_hist1 CHECK (historial_financiero_semanal BETWEEN 0 AND 1000000000),
CONSTRAINT CK_hist2 CHECK (historial_financiero_mensual BETWEEN 0 AND 1000000000)
);
GO

CREATE TABLE Notificaciones(
id_notificaciones INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
notificacion VARCHAR(255) NOT NULL,
fecha_envio DATETIME NOT NULL DEFAULT GETDATE(),
CONSTRAINT PK_noti PRIMARY KEY (id_notificaciones),
CONSTRAINT FK_Notificaciones_usuario FOREIGN KEY (dni_usuario) REFERENCES Usuarios (dni) ON DELETE CASCADE ON UPDATE CASCADE
);
GO

CREATE TABLE Diagnosticos(
id_diagnosticos INT IDENTITY (1,1),
dni_usuario VARCHAR(8) NOT NULL,
diagnostico_ahorro VARCHAR(255) NOT NULL,
ratio_decimal DECIMAL(5,2) NOT NULL,
CONSTRAINT PK_diagnosticos PRIMARY KEY (id_diagnosticos),
CONSTRAINT FK_Diagnosticos_usuario FOREIGN KEY (dni_usuario) REFERENCES Usuarios(dni) ON UPDATE CASCADE,
CONSTRAINT CK_ratio CHECK (ratio_decimal BETWEEN 0 AND 100)
);
GO

CREATE TABLE Espacios_Compartidos(
id_espacio INT IDENTITY(1,1),
nombre_espacio VARCHAR(100) NOT NULL,
CONSTRAINT PK_spaces PRIMARY KEY (id_espacio)
);
GO

CREATE TABLE Usuarios_Espacios(
dni_usuario VARCHAR(8),
id_espacio INT,
parentesco VARCHAR(100) NOT NULL,
CONSTRAINT PK_user_space PRIMARY KEY (dni_usuario,id_espacio),
CONSTRAINT FK_UserEspacio_usuario FOREIGN KEY(dni_usuario)REFERENCES Usuarios(dni) ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT FK_UserEspacio_espacio FOREIGN KEY (id_espacio) REFERENCES Espacios_Compartidos(id_espacio) ON DELETE CASCADE ON UPDATE CASCADE
);
GO

CREATE TABLE Funciones_Automaticas(
id_funcion INT IDENTITY(1,1),
dni_usuario VARCHAR(8) NOT NULL,
id_meta_ahorro INT,
registrar_ahorro_automatico BIT NOT NULL DEFAULT 1,
modalidad VARCHAR(20) NOT NULL DEFAULT 'Automatico',
monto_programado DECIMAL(12,2) NOT NULL DEFAULT 0.00,
frecuencia VARCHAR(20) NOT NULL DEFAULT 'Mensual',
CONSTRAINT PK_func_auto PRIMARY KEY (id_funcion),
CONSTRAINT FK_FunAut_usuario FOREIGN KEY (dni_usuario) REFERENCES Usuarios(dni) ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT FK_FunAut_Meta FOREIGN KEY (id_meta_ahorro) REFERENCES Metas_de_ahorro (id_meta_ahorro),
CONSTRAINT CK_modalidad_funcion CHECK (modalidad IN ('Manual', 'Automatico')),
CONSTRAINT CK_monto_funcion CHECK (monto_programado >= 0),
CONSTRAINT CK_frecuencia_funcion CHECK (frecuencia IN ('Semanal', 'Quincenal', 'Mensual'))
);
GO
