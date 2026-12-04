db.createCollection("C_Artista", {
  "$jsonSchema": {
    "bsonType": "object",
    "required": [
      "_id",
      "nombre",
      "apellido",
      "nombreArtistico",
      "dni",
      "correo",
      "contrasena",
      "teléfono",
      "biografía",
      "estáVerificado",
      "calificaciónPromedio",
      "totalResenas",
      "redesSociales",
      "portafolios",
      "encargos",
      "resenas"
    ],
    "properties": {
      "_id": { "bsonType": "objectId" },
      "nombre": { "bsonType": "string", "minLength": 1 },
      "apellido": { "bsonType": "string", "minLength": 1 },
      "nombreArtistico": { "bsonType": "string", "minLength": 1 },
      "dni": { "bsonType": "string", "pattern": "^[0-9]{8}$" },
      "correo": { "bsonType": "string", "pattern": "^.+@.+\\..+$" },
      "contrasena": { "bsonType": "string", "minLength": 1 },
      "teléfono": { "bsonType": "string", "minLength": 1 },
      "biografía": { "bsonType": "string" },
      "estáVerificado": { "bsonType": "bool" },
      "calificaciónPromedio": { "bsonType": "double", "minimum": 0, "maximum": 5 },
      "totalResenas": { "bsonType": "int", "minimum": 0 },
      "redesSociales": { "bsonType": "array", "uniqueItems": true },
      "portafolios": { "bsonType": "array", "uniqueItems": true },
      "encargos": { "bsonType": "array" },
      "resenas": { "bsonType": "array" }
    }
  }
})




db.createCollection("C_Empresa", {
  "$jsonSchema": {
    "bsonType": "object",
    "required": [
      "_id",
      "razonSocial",
      "ruc",
      "correo",
      "contrasena",
      "teléfono",
      "nombreRepresentante",
      "encargos",
      "resenas",
      "licencias"
    ],
    "properties": {
      "_id": { "bsonType": "objectId" },
      "razonSocial": { "bsonType": "string", "minLength": 1 },
      "ruc": { "bsonType": "string", "pattern": "^(10|20)[0-9]{9}$" },
      "correo": { "bsonType": "string", "pattern": "^.+@.+\\..+$" },
      "contrasena": { "bsonType": "string", "minLength": 1 },
      "teléfono": { "bsonType": "string", "minLength": 1 },
      "nombreRepresentante": { "bsonType": "string", "minLength": 1 },
      "encargos": { "bsonType": "array" },
      "resenas": { "bsonType": "array" },
      "licencias": { "bsonType": "array" }
    }
  }
});




db.createCollection("C_Pago", {
  "$jsonSchema": {
    "bsonType": "object",
    "required": [
      "_id",
      "monto",
      "estadoPago",
      "fechaPago",
      "idEmpresa",
      "idArtista"
    ],
    "properties": {
      "_id": { "bsonType": "objectId" },
      "monto": { "bsonType": "double", "minimum": 0 },
      "estadoPago": {
        "bsonType": "string",
        "enum": ["Pendiente", "Completado", "Rechazado"]
      },
      "fechaPago": { "bsonType": "date" },
      "idEmpresa": { "bsonType": "objectId" },
      "idArtista": { "bsonType": "objectId" },
      "encargo": { "bsonType": "object" },
      "licencia": { "bsonType": "object" }
    }
  }
});