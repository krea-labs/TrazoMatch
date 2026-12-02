// TrazoMatch - Non-relational Database Insertion Script
const db = db.getSiblingDB("TrazoMatch_NoSQL_DB");


db.C_Empresa.insertOne({
    "_id": "EM01",
    "nombre": "MiraiArt INC",
    "razonsocial": "MiraiArt INC",
    "nombreComercial": "MiraiArt",
    "ruc": "123456789",
    "correo": "info@miraiart.com",
    "nombreRepresentante": "Saori Tanaka",
    "correoRepresentante": "saori.tanaka@miraiart.com",
    "encargos": [
        {

            "idEncargo": "EN01",
            "idArtista": "AR01",
            "nombreArtístico": "JPDrawings",
            "dni": "12345678",
            "correo": "juan.perez@example.com",
            "nombreEncargo": "Retrato Personalizado",
            "descripciónEncargo": "Encargo de un retrato digital personalizado basado en una fotografía proporcionada por el cliente.",
            "estado": "En progreso",
        },
        {

            "idEncargo": "EN02",
            "idArtista": "AR02",
            "nombreArtístico": "Artista1",
            "dni": "87654321",
            "correo": "artista1@example.com",
            "nombreEncargo": "Pintura Abstracta",
            "descripciónEncargo": "Encargo de una pintura abstracta en canvas.",
            "estado": "En progreso",
        }
    ],

    "reseñas": [
        {
            "idArtista": "AR01",
            "idReseña": "RE01",
            "empresa": "Editorial Fantasía",
            "comentario": "Excelente trabajo, muy satisfecha con el resultado.",
            "puntuación": 5
        },
    ]

})


// Insert payment documents into the C_Pago collection
db.C_Pago.insertMany([
    {
        "_id": "PA01", // Equivale a idPago: 1 (Licencia 1 - Cervecería Artesanal Andes -> Valeria Quispe)
        "monto": 810.00,
        "métodoPago": "Transferencia Bancaria",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-01",
        "idEmpresa": "EM11",
        "idArtista": "AR01",
        "encargo": null,
        "licencia": {
            "idLicencia": "LI01",
            "tipoLicencia": "Comercial - Empaques",
            "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_001.pdf",
            "fechaEmisión": "2025-03-01"
        }
    },
    {
        "_id": "PA02", // Equivale a idPago: 2 (Licencia 2 - Urban Games Studio -> Camila Mendoza)
        "monto": 1830.00,
        "métodoPago": "Tarjeta de Crédito",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-05",
        "idEmpresa": "EM12",
        "idArtista": "AR03",
        "encargo": null,
        "licencia": {
            "idLicencia": "LI02",
            "tipoLicencia": "Uso en Videojuego",
            "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_002.pdf",
            "fechaEmisión": "2025-03-05"
        }
    },
    {
        "_id": "PA03", // Equivale a idPago: 5 (Encargo 1 - Cervecería Artesanal Andes -> Valeria Quispe)
        "monto": 600.00,
        "métodoPago": "Transferencia Bancaria",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-18",
        "idEmpresa": "EM11",
        "idArtista": "AR01",
        "encargo": {
            "idEncargo": "EN01",
            "nombreEncargo": "Etiqueta Edición Andina",
            "estadoEncargo": "Terminado"
        },
        "licencia": null
    },
    {
        "_id": "PA04", // Equivale a idPago: 6 (Encargo 2 - Urban Games Studio -> Camila Mendoza)
        "monto": 500.00,
        "métodoPago": "Tarjeta de Crédito",
        "estadoPago": "Pendiente",
        "fechaPago": "2025-03-22",
        "idEmpresa": "EM12",
        "idArtista": "AR03",
        "encargo": {
            "idEncargo": "EN02",
            "nombreEncargo": "Arte Conceptual Nivel 4",
            "estadoEncargo": "En proceso"
        },
        "licencia": null
    },
    {
        "_id": "PA05", // Equivale a idPago: 12 (Licencia 8 - Ritmo Indie Producciones -> Bruno Delgado)
        "monto": 450.00,
        "métodoPago": "Tarjeta de Débito",
        "estadoPago": "Rechazado",
        "fechaPago": "2025-04-05",
        "idEmpresa": "EM19",
        "idArtista": "AR08",
        "encargo": null,
        "licencia": {
            "idLicencia": "LI08",
            "tipoLicencia": "Portada Musical",
            "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_008.pdf",
            "fechaEmisión": "2025-04-05"
        }
    }
]);