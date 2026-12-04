
db.createCollection("C_Artista", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Artista",
            "properties": {
                "_id": {
                    "bsonType": "string"
                },
                "nombre": {
                    "bsonType": "string"
                },
                "apellido": {
                    "bsonType": "string"
                },
                "nombreArtistico": {
                    "bsonType": "string"
                },
                "dni": {
                    "bsonType": "string"
                },
                "correo": {
                    "bsonType": "string"
                },
                "contrasena": {
                    "bsonType": "string"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "biografia": {
                    "bsonType": "string"
                },
                "estaVerificado": {
                    "bsonType": "bool"
                },
                "calificacionPromedio": {
                    "bsonType": "number",
                    "maximum": 5,
                    "minimum": 0
                },
                "totalResenas": {
                    "bsonType": "number",
                    "minimum": 0
                },
                "redesSociales": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "nombreRedSocial": {
                                "bsonType": "string"
                            },
                            "link": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "nombreRedSocial",
                            "link"
                        ]
                    }
                },
                "portafolios": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idPortafolio": {
                                "bsonType": "string"
                            },
                            "nombrePortafolio": {
                                "bsonType": "string"
                            },
                            "descripcion": {
                                "bsonType": "string"
                            },
                            "obras": {
                                "bsonType": "array",
                                "additionalItems": true,
                                "items": {
                                    "bsonType": "object",
                                    "properties": {
                                        "idObra": {
                                            "bsonType": "string"
                                        },
                                        "nombreObra": {
                                            "bsonType": "string"
                                        },
                                        "descripcion": {
                                            "bsonType": "string"
                                        },
                                        "tipoRecurso": {
                                            "bsonType": "string"
                                        },
                                        "tipoTecnica": {
                                            "bsonType": "string"
                                        },
                                        "estilo": {
                                            "bsonType": "string"
                                        },
                                        "paletaColores": {
                                            "bsonType": "string"
                                        },
                                        "tipografiaAsociada": {
                                            "bsonType": "string"
                                        },
                                        "urlImagen": {
                                            "bsonType": "string"
                                        },
                                        "urlPruebaAutoria": {
                                            "bsonType": "string"
                                        },
                                        "certificadoHumano": {
                                            "bsonType": "bool"
                                        },
                                        "esLicenciable": {
                                            "bsonType": "bool"
                                        },
                                        "precioBase": {
                                            "bsonType": "number",
                                            "minimum": 0
                                        },
                                        "fechaCreacion": {
                                            "bsonType": "string",
                                            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                                        }
                                    },
                                    "additionalProperties": false,
                                    "required": [
                                        "idObra",
                                        "nombreObra",
                                        "descripcion",
                                        "esLicenciable",
                                        "precioBase",
                                        "fechaCreacion"
                                    ]
                                }
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idPortafolio",
                            "nombrePortafolio",
                            "descripcion",
                            "obras"
                        ]
                    }
                },
                "encargos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idEncargo": {
                                "bsonType": "string"
                            },
                            "idEmpresa": {
                                "bsonType": "string"
                            },
                            "razonSocial": {
                                "bsonType": "string"
                            },
                            "nombreEncargo": {
                                "bsonType": "string"
                            },
                            "descripcionEncargo": {
                                "bsonType": "string"
                            },
                            "estadoEncargo": {
                                "bsonType": "string",
                                "enum": [
                                    "En proceso",
                                    "Terminado",
                                    "Cancelado",
                                    "En revisión"
                                ]
                            },
                            "avances": {
                                "bsonType": "array",
                                "additionalItems": true,
                                "items": {
                                    "bsonType": "object",
                                    "properties": {
                                        "fechaAvance": {
                                            "bsonType": "string",
                                            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                                        },
                                        "urlEntregable": {
                                            "bsonType": "string"
                                        },
                                        "retroalimentacion": {
                                            "bsonType": "string"
                                        }
                                    },
                                    "additionalProperties": false
                                }
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idEncargo",
                            "idEmpresa",
                            "razonSocial",
                            "nombreEncargo",
                            "estadoEncargo"
                        ]
                    }
                },
                "resenas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idResena": {
                                "bsonType": "string"
                            },
                            "razonSocial": {
                                "bsonType": "string"
                            },
                            "calificacion": {
                                "bsonType": "int",
                                "maximum": 5,
                                "minimum": 1
                            },
                            "comentario": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idResena",
                            "razonSocial",
                            "calificacion"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "_id",
                "nombre",
                "apellido",
                "nombreArtistico",
                "dni",
                "correo",
                "contrasena"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




use TrazoMatch;

db.createCollection("C_Empresa", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Empresa",
            "properties": {
                "_id": {
                    "bsonType": "string"
                },
                "razonSocial": {
                    "bsonType": "string"
                },
                "nombreComercial": {
                    "bsonType": "string"
                },
                "ruc": {
                    "bsonType": "string"
                },
                "correo": {
                    "bsonType": "string"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "nombreRepresentante": {
                    "bsonType": "string"
                },
                "encargos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idEncargo": {
                                "bsonType": "string"
                            },
                            "idArtista": {
                                "bsonType": "string"
                            },
                            "nombreArtistico": {
                                "bsonType": "string"
                            },
                            "nombreEncargo": {
                                "bsonType": "string"
                            },
                            "descripcionEncargo": {
                                "bsonType": "string"
                            },
                            "estadoEncargo": {
                                "bsonType": "string",
                                "enum": [
                                    "En proceso",
                                    "Terminado",
                                    "Cancelado",
                                    "En revisión"
                                ]
                            },
                            "avances": {
                                "bsonType": "array",
                                "additionalItems": true,
                                "items": {
                                    "bsonType": "object",
                                    "properties": {
                                        "fechaAvance": {
                                            "bsonType": "string",
                                            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                                        },
                                        "urlEntregable": {
                                            "bsonType": "string"
                                        },
                                        "retroalimentacion": {
                                            "bsonType": "string"
                                        }
                                    },
                                    "additionalProperties": false,
                                    "required": [
                                        "fechaAvance",
                                        "urlEntregable"
                                    ]
                                }
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idEncargo",
                            "idArtista",
                            "nombreArtistico",
                            "nombreEncargo",
                            "estadoEncargo"
                        ]
                    }
                },
                "resenas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idResena": {
                                "bsonType": "string"
                            },
                            "idArtista": {
                                "bsonType": "string"
                            },
                            "calificacion": {
                                "bsonType": "int",
                                "maximum": 5,
                                "minimum": 1
                            },
                            "comentario": {
                                "bsonType": "string"
                            },
                            "fechaResena": {
                                "bsonType": "string",
                                "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idResena",
                            "idArtista",
                            "calificacion",
                            "fechaResena"
                        ]
                    }
                },
                "licencias": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idLicencia": {
                                "bsonType": "string"
                            },
                            "tipoLicencia": {
                                "bsonType": "string",
                                "enum": [
                                    "Exclusiva",
                                    "No Exclusiva",
                                    "Temporal"
                                ]
                            },
                            "urlDocumentoLegal": {
                                "bsonType": "string"
                            },
                            "fechaEmision": {
                                "bsonType": "string",
                                "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                            },
                            "fechaVencimiento": {
                                "bsonType": "string",
                                "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                            },
                            "obrasLicenciadas": {
                                "bsonType": "array",
                                "additionalItems": true,
                                "items": {
                                    "bsonType": "object",
                                    "properties": {
                                        "idObra": {
                                            "bsonType": "string"
                                        },
                                        "nombreObra": {
                                            "bsonType": "string"
                                        }
                                    },
                                    "additionalProperties": false,
                                    "required": [
                                        "idObra",
                                        "nombreObra"
                                    ]
                                }
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idLicencia",
                            "tipoLicencia",
                            "urlDocumentoLegal",
                            "fechaEmision",
                            "obrasLicenciadas"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "_id",
                "razonSocial",
                "nombreComercial",
                "ruc",
                "correo"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("C_Pago", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Pago",
            "properties": {
                "_id": {
                    "bsonType": "string"
                },
                "monto": {
                    "bsonType": "number",
                    "minimum": 0
                },
                "metodoPago": {
                    "bsonType": "string"
                },
                "estadoPago": {
                    "bsonType": "string",
                    "enum": [
                        "Completado",
                        "Pendiente",
                        "Rechazado"
                    ]
                },
                "fechaPago": {
                    "bsonType": "string",
                    "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                },
                "idEmpresa": {
                    "bsonType": "string"
                },
                "idArtista": {
                    "bsonType": "string"
                },
                "encargo": {
                    "bsonType": "object",
                    "properties": {
                        "idEncargo": {
                            "bsonType": "string"
                        },
                        "nombreEncargo": {
                            "bsonType": "string"
                        },
                        "estadoEncargo": {
                            "bsonType": "string",
                            "enum": [
                                "Terminado",
                                "En proceso",
                                "Cancelado",
                                "En revisión"
                            ]
                        }
                    },
                    "additionalProperties": false,
                    "required": [
                        "idEncargo",
                        "nombreEncargo",
                        "estadoEncargo"
                    ]
                },
                "idLicencia": {
                    "bsonType": "string"
                }
            },
            "additionalProperties": false,
            "required": [
                "_id",
                "monto",
                "metodoPago",
                "estadoPago",
                "fechaPago",
                "idEmpresa",
                "idArtista"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});



db.createCollection("C_Resena", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Resena",
            "properties": {
                "_id": {
                    "bsonType": "string"
                },
                "idArtista": {
                    "bsonType": "string"
                },
                "idEmpresa": {
                    "bsonType": "string"
                },
                "razonSocial": {
                    "bsonType": "string"
                },
                "calificacion": {
                    "bsonType": "int",
                    "maximum": 5,
                    "minimum": 1
                },
                "comentario": {
                    "bsonType": "string"
                },
                "fechaResena": {
                    "bsonType": "string",
                    "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
                }
            },
            "additionalProperties": false,
            "required": [
                "_id",
                "idArtista",
                "idEmpresa",
                "razonSocial",
                "calificacion",
                "fechaResena"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});