//TrazoMatch General Queries for NoSQL Database
const db = getSiblingDB('TrazoMatch_NoSQL_DB');

// Queries goes bellow here

//Query 01: Busco artistas verificados que tengan obras licensiables de estilo botanico con un precio base mayor o igual a 450, y quiero obtener su nombre artístico, estado de verificación, nombre del portafolio y sus obras relacionadas.
db.C_Artista.find(
    {
        estáVerificado: true,
        "portafolio.obras": {
            $elemMatch: {
                esLicensiable: true,
                estilo: "Botánico",
                precioBase: { gte: 450 }
            }
        }
    },
    {
        _id: 0,
        nombreArtístico: 1,
        estáVerificado: 1,
        "portafolio.nombrePortafolio": 1,
        "portafolio.obras.$": 1
    }
);

//Query 02: Mostrar artistas verificados que tengan reseñas con calificación mayor o igual a 4, y quiero obtener su nombre artístico, biografía y calificacion exacta.
db.C_Artista.find(
    {
        estáVerificado: true,
        "reseñas.calificación": { $gte: 4 }
    },
    {
        _id: 0,
        nombreArtístico: 1,
        biografía: 1,
        reseñas: {
            $elemMatch: {
                calificación: { $gte: 4 }
            }
        }
    }
);

//Query 03: Mostrar las empresas que tengan licencias de tipo "Exclusiva" emitidas, obteniendo su nombre comercial, nombre del representante, correo de contacto y el detalle de sus licencias registradas (RF05).
db.C_Empresa.find(
    {
        "licencias.tipoLicencia": "Exclusiva"
    },
    {
        _id: 0,
        nombreComercial: 1,
        nombreRepresentante: 1,
        correo: 1,
        licencias: 1
    }
);

//Query 04: Listar las transacciones financieras que se encuentren en estado "Completado" y cuyo monto sea mayor a 500 soles, mostrando el monto, el método de pago, la fecha de pago y el identificador de la empresa y del artista involucrados (RF11).
db.C_Pago.find(
    {
        estadoPago: "Completado",
        monto: { $gt: 500 }
    },
    {
        _id: 0,
        monto: 1,
        métodoPago: 1,
        fechaPago: 1,
        idEmpresa: 1,
        idArtista: 1
    }
);

//Query 05: Consultar el historial completo de reseñas registradas para el artista con código "AR01" que tengan una calificación igual a 5, mostrando la razón social del cliente, el comentario y la fecha de la reseña para validar el Patrón Subconjunto (RF07).
db.C_Reseña.find(
    {
        idArtista: "AR01",
        calificación: 5
    },
    {
        _id: 0,
        razónSocial: 1,
        calificación: 1,
        comentario: 1,
        fechaReseña: 1
    }
);

//Query 06: Buscar artistas verificados que tengan obras de tipo "Vector" con certificado de creación humana, mostrando su nombre artístico, correo de contacto, redes sociales y el detalle de sus portafolios (RF06 y RF12).
db.C_Artista.find(
    {
        estáVerificado: true,
        "portafolios.obras.tipoRecurso": "Vector",
        "portafolios.obras.certificadoHumano": true
    },
    {
        _id: 0,
        nombreArtístico: 1,
        correo: 1,
        redesSociales: 1,
        portafolios: 1
    }
);

//Query 07: Consultar los artistas con alta trayectoria en la plataforma que cuenten con más de 10 reseñas en total y una calificación promedio mayor o igual a 4.5, mostrando su nombre artístico, biografía, calificación promedio y total de reseñas (RF07 - Patrón Subconjunto).
db.C_Artista.find(
    {
        totalReseñas: { $gt: 10 },
        calificaciónPromedio: { $gte: 4.5 }
    },
    {
        _id: 0,
        nombreArtístico: 1,
        biografía: 1,
        calificaciónPromedio: 1,
        totalReseñas: 1,
        reseñas: 1
    }
);

//Query 08: Listar las empresas que tienen encargos personalizados en estado "En revisión", obteniendo su razón social, nombre comercial, representante y el detalle de sus encargos con los avances cargados (RF08, RF09 y RF10).
db.C_Empresa.find(
    {
        "encargos.estadoEncargo": "En revisión"
    },
    {
        _id: 0,
        razónSocial: 1,
        nombreComercial: 1,
        nombreRepresentante: 1,
        encargos: 1
    }
);

//Query 09: Identificar los pagos que se encuentran en estado "Pendiente" o "Rechazado" para hacer seguimiento de cobranza, mostrando el código de pago, monto, método de pago, fecha y los identificadores de la empresa y del artista (RF11).
db.C_Pago.find(
    {
        estadoPago: { $in: ["Pendiente", "Rechazado"] }
    },
    {
        _id: 1,
        monto: 1,
        métodoPago: 1,
        estadoPago: 1,
        fechaPago: 1,
        idEmpresa: 1,
        idArtista: 1
    }
);

//Query 10: Consultar en el historial completo de reseñas aquellas valoraciones con calificación menor o igual a 4 para identificar oportunidades de mejora en los encargos, mostrando el código del artista, la razón social de la empresa, la calificación y el comentario (RF07).
db.C_Reseña.find(
    {
        calificación: { $lte: 4 }
    },
    {
        _id: 0,
        idArtista: 1,
        razónSocial: 1,
        calificación: 1,
        comentario: 1,
        fechaReseña: 1
    }
);