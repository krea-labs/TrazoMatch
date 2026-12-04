db.createCollection("C_Artista", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Artista",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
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
                "teléfono": {
                    "bsonType": "string"
                },
                "biografía": {
                    "bsonType": "string"
                },
                "estáVerificado": {
                    "bsonType": "bool"
                },
                "calificaciónPromedio": {
                    "bsonType": "number"
                },
                "totalResenas": {
                    "bsonType": "number"
                },
                "redesSociales": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                },
                "portafolios": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                },
                "encargos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                },
                "resenas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("C_Empresa", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Empresa",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "razonSocial": {
                    "bsonType": "string"
                },
                "ruc": {
                    "bsonType": "string"
                },
                "correo": {
                    "bsonType": "string"
                },
                "contrasena": {
                    "bsonType": "string"
                },
                "teléfono": {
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
                        "additionalProperties": false
                    }
                },
                "resenas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                },
                "licencias": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "additionalProperties": false
                    }
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("C_Pago", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "C_Pago",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "monto": {
                    "bsonType": "number"
                },
                "estadoPago": {
                    "bsonType": "string"
                },
                "fechaPago": {
                    "bsonType": "date"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "idArtista": {
                    "bsonType": "objectId"
                },
                "encargo": {
                    "bsonType": "object",
                    "additionalProperties": false
                },
                "licencia": {
                    "bsonType": "object",
                    "additionalProperties": false
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});