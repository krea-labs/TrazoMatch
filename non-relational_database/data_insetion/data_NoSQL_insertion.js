// TrazoMatch - Non-relational Database Insertion Script
const db = db.getSiblingDB("TrazoMatch_NoSQL_DB");

db.C_Empresa.insertMany([
    {
        "_id": "EM01",
        "razónSocial": "Cervecería Artesanal Andes S.A.C.",
        "nombreComercial": "Andes Brew",
        "ruc": "20601100011",
        "correo": "contacto@andesbrew.pe",
        "teléfono": "992200011",
        "nombreRepresentante": "Carlos Espinoza",
        "encargos": [
            {
                "idEncargo": "EN01",
                "idArtista": "AR01",
                "nombreArtístico": "ValeTrazo",
                "nombreEncargo": "Etiqueta Edición Andina",
                "estadoEncargo": "Terminado"
            }
        ],
        "reseñas": [
            {
                "idReseña": "RE01",
                "idArtista": "AR01",
                "calificación": 5,
                "comentario": "Excelente nivel de detalle y entrega puntual en el encargo.",
                "fechaReseña": "2025-03-20"
            }
        ],
        "licencias": [
            {
                "idLicencia": "LI01",
                "tipoLicencia": "Exclusiva",
                "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_001.pdf",
                "fechaEmisión": "2025-03-01",
                "fechaVencimiento": "2026-03-01",
                "obrasLicenciadas": [
                    {
                        "idObra": "OB01",
                        "nombreObra": "Cantuta del Alba"
                    },
                    {
                        "idObra": "OB02",
                        "nombreObra": "Rama de Eucalipto"
                    }
                ]
            }
        ]
    },
    {
        "_id": "EM02",
        "razónSocial": "Urban Games Studio E.I.R.L.",
        "nombreComercial": "Urban Games",
        "ruc": "20601100012",
        "correo": "hola@urbangames.io",
        "teléfono": "992200012",
        "nombreRepresentante": "Andrea Morales",
        "encargos": [
            {
                "idEncargo": "EN02",
                "idArtista": "AR02",
                "nombreArtístico": "CamilaChroma",
                "nombreEncargo": "Arte Conceptual Nivel 4",
                "estadoEncargo": "En proceso"
            }
        ],
        "reseñas": [
            {
                "idReseña": "RE02",
                "idArtista": "AR02",
                "calificación": 4,
                "comentario": "Muy buen arte conceptual, comunicación clara durante el avance.",
                "fechaReseña": "2025-03-26"
            }
        ],
        "licencias": [
            {
                "idLicencia": "LI02",
                "tipoLicencia": "No Exclusiva",
                "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_002.pdf",
                "fechaEmisión": "2025-03-05",
                "fechaVencimiento": "2026-03-01",
                "obrasLicenciadas": [
                    {
                        "idObra": "OB05",
                        "nombreObra": "Ciudad Orbital 09"
                    },
                    {
                        "idObra": "OB06",
                        "nombreObra": "Mercado Cibernético"
                    }
                ]
            }
        ]
    },
    {
        "_id": "EM03",
        "razónSocial": "Kawsay Foods S.A.",
        "nombreComercial": "Kawsay Foods",
        "ruc": "20601100013",
        "correo": "marcas@kawsayfoods.com",
        "teléfono": "992200013",
        "nombreRepresentante": "Jorge Huamán",
        "encargos": [
            {
                "idEncargo": "EN03",
                "idArtista": "AR01",
                "nombreArtístico": "ValeTrazo",
                "nombreEncargo": "Serie de Granos Ancestrales",
                "estadoEncargo": "Terminado"
            }
        ],
        "reseñas": [
            {
                "idReseña": "RE03",
                "idArtista": "AR01",
                "calificación": 5,
                "comentario": "Las ilustraciones botánicas elevaron mucho la presentación del producto.",
                "fechaReseña": "2025-03-30"
            }
        ],
        "licencias": [
            {
                "idLicencia": "LI03",
                "tipoLicencia": "Exclusiva",
                "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_003.pdf",
                "fechaEmisión": "2025-03-10",
                "fechaVencimiento": "2025-09-10",
                "obrasLicenciadas": [
                    {
                        "idObra": "OB03",
                        "nombreObra": "Hojas de Quinua"
                    },
                    {
                        "idObra": "OB04",
                        "nombreObra": "Flor de Papa Nativa"
                    }
                ]
            }
        ]
    },
    {
        "_id": "EM04",
        "razónSocial": "Editorial Sur Libros S.A.C.",
        "nombreComercial": "Editorial Sur",
        "ruc": "20601100014",
        "correo": "editorial@surlibros.pe",
        "teléfono": "992200014",
        "nombreRepresentante": "Patricia Ríos",
        "encargos": [
            {
                "idEncargo": "EN04",
                "idArtista": "AR04",
                "nombreArtístico": "LucíaBoceto",
                "nombreEncargo": "Ilustraciones Cuento Bosque",
                "estadoEncargo": "En revisión"
            }
        ],
        "reseñas": [
            {
                "idReseña": "RE05",
                "idArtista": "AR04",
                "calificación": 4,
                "comentario": "Personajes muy expresivos, solo faltaron pequeños ajustes de color.",
                "fechaReseña": "2025-04-02"
            }
        ],
        "licencias": [
            {
                "idLicencia": "LI04",
                "tipoLicencia": "Temporal",
                "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_004.pdf",
                "fechaEmisión": "2025-03-15",
                "fechaVencimiento": "2026-03-01",
                "obrasLicenciadas": [
                    {
                        "idObra": "OB08",
                        "nombreObra": "Bosque de Queñuales"
                    }
                ]
            }
        ]
    },
    {
        "_id": "EM05",
        "razónSocial": "Ritmo Indie Producciones S.A.C.",
        "nombreComercial": "Ritmo Indie",
        "ruc": "20601100019",
        "correo": "hola@ritmoindie.fm",
        "teléfono": "992200019",
        "nombreRepresentante": "Miguel Flores",
        "encargos": [
            {
                "idEncargo": "EN09",
                "idArtista": "AR05",
                "nombreArtístico": "BrunoGráfica",
                "nombreEncargo": "Identidad Visual Álbum",
                "estadoEncargo": "En revisión"
            }
        ],
        "reseñas": [
            {
                "idReseña": "RE06",
                "idArtista": "AR05",
                "calificación": 3,
                "comentario": "Buen estilo retro, aunque los tiempos de revisión se extendieron.",
                "fechaReseña": "2025-04-07"
            }
        ],
        "licencias": [
            {
                "idLicencia": "LI08",
                "tipoLicencia": "Exclusiva",
                "urlDocumentoLegal": "https://docs.trazomatch.pe/licencias/lic_008.pdf",
                "fechaEmisión": "2025-04-05",
                "fechaVencimiento": "2026-04-05",
                "obrasLicenciadas": [
                    {
                        "idObra": "OB11",
                        "nombreObra": "Synthwave 1984"
                    }
                ]
            }
        ]
    }
]);

db.C_Pago.insertMany([
    {
        "_id": "PA01",
        "monto": 810.0,
        "métodoPago": "Transferencia Bancaria",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-01",
        "idEmpresa": "EM01",
        "idArtista": "AR01",
        "idLicencia": "LI01"
    },
    {
        "_id": "PA02",
        "monto": 1830.0,
        "métodoPago": "Tarjeta de Crédito",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-05",
        "idEmpresa": "EM02",
        "idArtista": "AR02",
        "idLicencia": "LI02"
    },
    {
        "_id": "PA03",
        "monto": 600.0,
        "métodoPago": "Transferencia Bancaria",
        "estadoPago": "Completado",
        "fechaPago": "2025-03-18",
        "idEmpresa": "EM01",
        "idArtista": "AR01",
        "encargo": {
            "idEncargo": "EN01",
            "nombreEncargo": "Etiqueta Edición Andina",
            "estadoEncargo": "Terminado"
        }
    },
    {
        "_id": "PA04",
        "monto": 500.0,
        "métodoPago": "Tarjeta de Crédito",
        "estadoPago": "Pendiente",
        "fechaPago": "2025-03-22",
        "idEmpresa": "EM02",
        "idArtista": "AR02",
        "encargo": {
            "idEncargo": "EN02",
            "nombreEncargo": "Arte Conceptual Nivel 4",
            "estadoEncargo": "En proceso"
        }
    },
    {
        "_id": "PA05",
        "monto": 450.0,
        "métodoPago": "Tarjeta de Débito",
        "estadoPago": "Rechazado",
        "fechaPago": "2025-04-05",
        "idEmpresa": "EM05",
        "idArtista": "AR05",
        "idLicencia": "LI08"
    }
]);
