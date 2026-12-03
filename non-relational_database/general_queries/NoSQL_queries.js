//TrazoMatch General Queries for NoSQL Database
const db = getSiblingDB('TrazoMatch_NoSQL_DB');

// Queries goes bellow here

//Query 3: Busco artistas verificados que tengan obras licensiables de estilo botanico con un precio base mayor o igual a 450, y quiero obtener su nombre artístico, estado de verificación, nombre del portafolio y sus obras relacionadas.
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

//Query 4: Mostrar artistas verificados que tengan reseñas con calificación mayor o igual a 4, y quiero obtener su nombre artístico, biografía y calificacion exacta.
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
