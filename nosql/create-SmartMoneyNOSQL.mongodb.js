const db = db.getSiblingDB("SmartMoneyNOSQL");
db.createCollection("Usuarios",{
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["_id","nombre","edad","genero","ingreso_mensual_usuario","tipo_trabajo"],
            properties: {
                _id: {bsonType: "string", pattern: "^[0-9]{8}$", description: "DNI de 8 digitos"},
                nombre: {bsonType: "string", minLength:1, maxLength:30},
                edad:{bsonType: "int", minimum: 18, maximum: 65},
                genero:{enum: ["Masculino","Femenino","F","M","Otro"]},
                ingreso_mensual_usuario:{bsonType:["double","decimal","int"], minimum: 0},
                tipo_trabajo:{bsonType: "string", maxLength: 100},
                cuentas: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["id_cuenta_banco","nombre_banco","dinero_cuenta","estado_actual_cuenta","tipo_categoria_cuenta"],
                        properties: {
                            id_cuenta_banco:{bsonType: "string", maxLength: 20},
                            nombre_banco:{bsonType: "string", maxLength: 100},
                            dinero_cuenta:{bsonType: ["double","decimal","int"], minimum: 0},
                            estado_actual_cuenta:{enum: ["Activa","Inactiva","Bloqueada","Cerrada","Embargada"]},
                            tipo_categoria_cuenta:{enum: ["Cuenta de ahorro","Cuenta corriente","Cuenta Sueldo"]}
                        }
                    }
                },
                presupuestos: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["id_presupuestos","id_categoria","tipo_servicio_invertido","cantidad_presupuesto","tipo_necesidad"],
                        properties: {
                            id_presupuestos: {bsonType: "int"},
                            id_categoria: {bsonType: "int"},
                            tipo_servicio_invertido: {bsonType: "string", maxLength: 50},
                            cantidad_presupuesto: {bsonType: ["double","decimal","int"],minimum: 0.01},
                            tipo_necesidad: {bsonType: "string", maxLength: 50}
                        }
                    }
                },
                transacciones_frecuentes: {
                    bsonType: "object",
                    properties: {
                        id_transaccion_frecuente: {bsonType: "int"},
                        transacciones_semanales: {bsonType: "int", minimum: 0},
                        transacciones_mensuales: {bsonType: "int", minimum: 0}
                    }
                },
                metas_ahorro: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["id_meta_ahorro","meta_ahorro","porcentaje_ahorro_semanal","porcentaje_ahorro_mensual","porcentaje_ahorro_anterior"],
                        properties: {
                            id_meta_ahorro: {bsonType: "int"},
                            meta_ahorro: {bsonType: ["double","decimal","int"], minimum: 0.01},
                            porcentaje_ahorro_semanal: {bsonType: ["double","decimal","int"], minimum: 0, maximum: 100},
                            porcentaje_ahorro_mensual: {bsonType: ["double","decimal","int"], minimum: 0, maximum: 100},
                            porcentaje_ahorro_anterior: {bsonType: ["double","decimal","int"], minimum: 0, maximum: 100}
                        }
                    }
                },
                funcion_automatica: {
                    bsonType: "object",
                    properties: {
                        id_funcion: {bsonType: "int"},
                        id_meta_ahorro: {bsonType: ["int","null"]},
                        registrar_ahorro_automatico: {bsonType: "bool"},
                        modalidad: {enum: ["Manual","Automatico"]},
                        monto_programado: {bsonType: ["double","decimal","int"], minimum: 0},
                        frecuencia: {enum: ["Semanal","Quincenal","Mensual"]}
                    }
                },
                diagnosticos: {
                    bsonType: "object",
                    properties: {
                        id_diagnosticos: {bsonType: "int"},
                        diagnostico_ahorro: {bsonType: "string", maxLength: 255},
                        ratio_decimal: {bsonType: ["double","decimal","int"], minimum: 0, maximum: 100}
                    }
                }
            }
        }
    }
});
db.Usuarios.createIndex({ "cuentas.id_cuenta_banco": 1 });

db.createCollection("Transacciones", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["_id","dni_usuario","id_cuenta_banco","id_categoria","tipo_servicio_invertido","monto_ingreso_transaccion","monto_salida_transaccion","fecha_transaccion"],
            properties: {
                _id: {bsonType: "int"},
                dni_usuario: {bsonType: "string", pattern: "^[0-9]{8}$"},
                id_cuenta_banco: {bsonType: "string", maxLength: 20},
                id_categoria: {bsonType: "int"},
                tipo_servicio_invertido: {bsonType: "string", maxLength: 50},
                monto_ingreso_transaccion: {bsonType: ["double","decimal","int"], minimum: 0},
                monto_salida_transaccion: {bsonType: ["double","decimal","int"], minimum: 0},
                fecha_transaccion: {bsonType: "date"}
            }
        }
    }
});
db.Transacciones.createIndex({ dni_usuario: 1, fecha_transaccion: -1 });

db.createCollection("Historial",{
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["_id","dni_usuario","historial_financiero_semanal","historial_financiero_mensual"],
            properties: {
                _id: {bsonType: "int"},
                dni_usuario: {bsonType: "string", pattern: "^[0-9]{8}$"},
                historial_financiero_semanal: {bsonType: ["double","decimal","int"], minimum: 0},
                historial_financiero_mensual: {bsonType: ["double","decimal","int"], minimum: 0}
            }
        }
    }
});
db.Historial.createIndex({ dni_usuario: 1 });

db.createCollection("Espacios_Compartidos", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["_id","nombre_espacio","miembros"],
            properties: {
                _id: {bsonType: "int"},
                nombre_espacio: {bsonType: "string", maxLength: 100},
                miembros: {
                    bsonType: "array",
                    minItems: 1,
                    items: {
                        bsonType: "object",
                        required: ["dni_usuario","parentesco"],
                        properties: {
                            dni_usuario: {bsonType: "string", pattern: "^[0-9]{8}$"},
                            parentesco: {bsonType: "string", maxLength: 100}
                        }
                    }
                }
            }
        }
    }
});
db.Espacios_Compartidos.createIndex({ "miembros.dni_usuario": 1 });

db.createCollection("Notificaciones", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["_id","dni_usuario","notificacion","fecha_envio"],
            properties: {
                _id: {bsonType: "int"},
                dni_usuario: {bsonType: "string", pattern: "^[0-9]{8}$"},
                notificacion: {bsonType: "string", maxLength: 255},
                fecha_envio: {bsonType: "date"}
            }
        }
    }
});
db.Notificaciones.createIndex({ dni_usuario: 1, fecha_envio: -1 });
