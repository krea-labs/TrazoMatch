// TrazoMatch General Queries adaptadas a la base de datos TrazoMatch
const db = db.getSiblingDB("TrazoMatch");

// Query 01: Artistas verificados con obras licenciables de estilo botánico y precioBase >= 450
db.C_Artista.find(
    {
        estáVerificado: true,
        "portafolios.obras": {
            $elemMatch: {
                esLicenciable: true,
                estilo: "Botánico",
                precioBase: { $gte: 450 }
            }
        }
    },
    {
        _id: 0,
        nombreArtistico: 1,
        estáVerificado: 1,
        portafolios: 1
    }
);

// Query 02: Artistas verificados con reseñas de calificación >= 4
db.C_Artista.find(
    {
        estáVerificado: true,
        "resenas.calificacion": { $gte: 4 }
    },
    {
        _id: 0,
        nombreArtistico: 1,
        biografía: 1,
        resenas: {
            $elemMatch: {
                calificacion: { $gte: 4 }
            }
        }
    }
);

// Query 03: Empresas con licencias de tipo "Exclusiva"
db.C_Empresa.find(
    {
        "licencias.tipoLicencia": "Exclusiva"
    },
    {
        _id: 0,
        razonSocial: 1,
        nombreRepresentante: 1,
        correo: 1,
        licencias: 1
    }
);

// Query 04: Transacciones en estado "Completado" con monto > 500
db.C_Pago.find(
    {
        estadoPago: "Completado",
        monto: { $gt: 500 }
    },
    {
        _id: 0,
        monto: 1,
        estadoPago: 1,
        fechaPago: 1,
        idEmpresa: 1,
        idArtista: 1
    }
);

// Query 05 (Adaptada sin C_Resena): Reseñas con calificación 5 del artista AR01 desde C_Artista
db.C_Artista.find(
    {
        _id: ObjectId("675000000000000000000001"),
        "resenas.calificacion": 5
    },
    {
        _id: 0,
        nombreArtistico: 1,
        resenas: {
            $filter: {
                input: "$resenas",
                as: "r",
                cond: { $eq: ["$$r.calificacion", 5] }
            }
        }
    }
);

// Query 06: Artistas verificados con obras de tipo "Vector" y certificadoHumano en true
db.C_Artista.find(
    {
        estáVerificado: true,
        "portafolios.obras": {
            $elemMatch: {
                tipoRecurso: "Vector",
                certificadoHumano: true
            }
        }
    },
    {
        _id: 0,
        nombreArtistico: 1,
        correo: 1,
        redesSociales: 1,
        portafolios: 1
    }
);

// Query 07: Artistas con totalResenas >= 5 y calificaciónPromedio >= 4.5
db.C_Artista.find(
    {
        totalResenas: { $gte: 5 },
        calificaciónPromedio: { $gte: 4.5 }
    },
    {
        _id: 0,
        nombreArtistico: 1,
        biografía: 1,
        calificaciónPromedio: 1,
        totalResenas: 1,
        resenas: 1
    }
);

// Query 08: Empresas con encargos en estado "En revisión"
db.C_Empresa.find(
    {
        "encargos.estadoEncargo": "En revisión"
    },
    {
        _id: 0,
        razonSocial: 1,
        nombreRepresentante: 1,
        encargos: 1
    }
);

// Query 09: Pagos en estado "Pendiente" o "Rechazado"
db.C_Pago.find(
    {
        estadoPago: { $in: ["Pendiente", "Rechazado"] }
    },
    {
        _id: 1,
        monto: 1,
        estadoPago: 1,
        fechaPago: 1,
        idEmpresa: 1,
        idArtista: 1
    }
);

// Query 10 (Adaptada sin C_Resena): Artistas con reseñas de calificación <= 4 para detectar oportunidades de mejora
db.C_Artista.find(
    {
        "resenas.calificacion": { $lte: 4 }
    },
    {
        _id: 1,
        nombreArtistico: 1,
        resenas: {
            $filter: {
                input: "$resenas",
                as: "r",
                cond: { $lte: ["$$r.calificacion", 4] }
            }
        }
    }
);