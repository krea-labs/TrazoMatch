// TrazoMatch - Non-relational Database Insertion Script
const db = db.getSiblingDB("TrazoMatch_NoSQL_DB");

// Mapas auxiliares de ObjectId para mantener las referencias consistentes entre colecciones
const artistaIds = {
    AR01: ObjectId("675000000000000000000001"),
    AR02: ObjectId("675000000000000000000002"),
    AR03: ObjectId("675000000000000000000003"),
    AR04: ObjectId("675000000000000000000004"),
    AR05: ObjectId("675000000000000000000005")
};

const empresaIds = {
    EM01: ObjectId("675000000000000000000101"),
    EM02: ObjectId("675000000000000000000102"),
    EM03: ObjectId("675000000000000000000103"),
    EM04: ObjectId("675000000000000000000104"),
    EM05: ObjectId("675000000000000000000105")
};

const pagoIds = {
    PA01: ObjectId("675000000000000000000201"),
    PA02: ObjectId("675000000000000000000202"),
    PA03: ObjectId("675000000000000000000203"),
    PA04: ObjectId("675000000000000000000204"),
    PA05: ObjectId("675000000000000000000205")
};

// 1. COLECCIÓN: C_Artista
db.C_Artista.insertMany([
    {
        _id: artistaIds.AR01,
        nombre: "Valeria",
        apellido: "Quispe",
        nombreArtistico: "ValeTrazo",
        dni: "71200001",
        correo: "valeria.quispe@trazomatch.pe",
        contrasena: "hash_password_01",
        teléfono: "991100001",
        biografía: "Ilustradora botánica y editorial enfocada en flora nativa peruana.",
        estáVerificado: true,
        calificaciónPromedio: 4.8,
        totalResenas: 5,
        redesSociales: [
            {
                nombreRedSocial: "Instagram",
                link: "https://instagram.com/valetrazo"
            },
            {
                nombreRedSocial: "Behance",
                link: "https://behance.net/valetrazo"
            }
        ],
        portafolios: [
            {
                idPortafolio: "PO01",
                nombrePortafolio: "Flora Andina y Botánica",
                descripcion: "Colección de ilustraciones botánicas de especies nativas del Perú.",
                obras: [
                    {
                        idObra: "OB01",
                        nombreObra: "Cantuta del Alba",
                        descripcion: "Ilustración botánica detallada de la flor nacional del Perú.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Acuarela Digital",
                        estilo: "Botánico",
                        paletaColores: "Rojo, Amarillo, Verde",
                        tipografiaAsociada: "Serif Clásica",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_001.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_001.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 450.0,
                        fechaCreacion: "2025-01-15"
                    },
                    {
                        idObra: "OB02",
                        nombreObra: "Rama de Eucalipto",
                        descripcion: "Estudio minimalista de hojas de eucalipto andino.",
                        tipoRecurso: "Vector",
                        tipoTecnica: "Vectorial",
                        estilo: "Minimalista",
                        paletaColores: "Verde Salvia, Blanco",
                        tipografiaAsociada: "Sans Serif Limpia",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_002.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_002.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 360.0,
                        fechaCreacion: "2025-02-02"
                    },
                    {
                        idObra: "OB08",
                        nombreObra: "Bosque de Queñuales",
                        descripcion: "Escena panorámica de bosque andino al amanecer.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Acuarela Digital",
                        estilo: "Editorial Infantil",
                        paletaColores: "Verde Bosque, Dorado, Crema",
                        tipografiaAsociada: "Manuscrita Orgánica",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_008.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_008.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 550.0,
                        fechaCreacion: "2025-01-28"
                    }
                ]
            },
            {
                idPortafolio: "PO02",
                nombrePortafolio: "Granos y Cultivos",
                descripcion: "Serie comercial para empaques de alimentos orgánicos.",
                obras: [
                    {
                        idObra: "OB03",
                        nombreObra: "Hojas de Quinua",
                        descripcion: "Ilustración orgánica de espigas de quinua real.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Acuarela Digital",
                        estilo: "Botánico",
                        paletaColores: "Dorado, Ocre, Verde",
                        tipografiaAsociada: "Serif Rústica",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_003.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_003.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 320.0,
                        fechaCreacion: "2025-02-10"
                    },
                    {
                        idObra: "OB04",
                        nombreObra: "Flor de Papa Nativa",
                        descripcion: "Detalle cromático de floración altoandina.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Ilustración Digital",
                        estilo: "Naturalista",
                        paletaColores: "Morado, Amarillo, Verde",
                        tipografiaAsociada: "Sans Serif Moderna",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_004.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_004.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 390.0,
                        fechaCreacion: "2025-02-18"
                    }
                ]
            }
        ],
        encargos: [
            {
                idEncargo: "EN01",
                idEmpresa: empresaIds.EM01,
                razonSocial: "Cervecería Artesanal Andes S.A.C.",
                nombreEncargo: "Etiqueta Edición Andina",
                descripcionEncargo: "Diseño de ilustración botánica envolvente para botella de cerveza artesanal edición limitada.",
                estadoEncargo: "Terminado",
                avances: [
                    {
                        fechaAvance: "2025-03-08",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en01_v1.png",
                        retroalimentacion: "Boceto aprobado, proceder con paleta final."
                    },
                    {
                        fechaAvance: "2025-03-17",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en01_final.png",
                        retroalimentacion: "Arte final aprobado para impresión."
                    }
                ]
            },
            {
                idEncargo: "EN03",
                idEmpresa: empresaIds.EM03,
                razonSocial: "Kawsay Foods S.A.",
                nombreEncargo: "Serie de Granos Ancestrales",
                descripcionEncargo: "Tres ilustraciones de quinua, kiwicha y cañihua para línea de empaques exportables.",
                estadoEncargo: "Terminado",
                avances: [
                    {
                        fechaAvance: "2025-03-28",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en03_final.png",
                        retroalimentacion: "Colores y texturas conformes con la identidad de marca."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE01",
                razonSocial: "Cervecería Artesanal Andes S.A.C.",
                calificacion: 5,
                comentario: "Excelente nivel de detalle y entrega puntual en el encargo."
            },
            {
                idResena: "RE03",
                razonSocial: "Kawsay Foods S.A.",
                calificacion: 5,
                comentario: "Las ilustraciones botánicas elevaron mucho la presentación del producto."
            },
            {
                idResena: "RE07",
                razonSocial: "Natura Cosmética Perú S.A.C.",
                calificacion: 5,
                comentario: "Trazo impecable y gran dominio de especies botánicas locales."
            }
        ]
    },
    {
        _id: artistaIds.AR02,
        nombre: "Camila",
        apellido: "Mendoza",
        nombreArtistico: "CamilaChroma",
        dni: "71200002",
        correo: "camila.mendoza@trazomatch.pe",
        contrasena: "hash_password_02",
        teléfono: "991100002",
        biografía: "Concept artist especializada en escenarios sci-fi y diseño de personajes para videojuegos.",
        estáVerificado: true,
        calificaciónPromedio: 4.0,
        totalResenas: 1,
        redesSociales: [
            {
                nombreRedSocial: "Instagram",
                link: "https://instagram.com/camilachroma"
            },
            {
                nombreRedSocial: "ArtStation",
                link: "https://artstation.com/camilachroma"
            },
            {
                nombreRedSocial: "Twitter",
                link: "https://twitter.com/camilachroma"
            }
        ],
        portafolios: [
            {
                idPortafolio: "PO03",
                nombrePortafolio: "Mundos Cyberpunk y Sci-Fi",
                descripcion: "Arte conceptual de entornos futuristas y arquitectura orbital.",
                obras: [
                    {
                        idObra: "OB05",
                        nombreObra: "Ciudad Orbital 09",
                        descripcion: "Vista panorámica de estación espacial comercial.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Pintura Digital",
                        estilo: "Sci-Fi",
                        paletaColores: "Cian, Azul Marino, Naranja",
                        tipografiaAsociada: "Display Futurista",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_005.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_005.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 950.0,
                        fechaCreacion: "2025-01-20"
                    },
                    {
                        idObra: "OB06",
                        nombreObra: "Mercado Cibernético",
                        descripcion: "Callejón nocturno iluminado por letreros holográficos.",
                        tipoRecurso: "Textura",
                        tipoTecnica: "Pintura Digital",
                        estilo: "Cyberpunk",
                        paletaColores: "Magenta, Neón, Negro",
                        tipografiaAsociada: "Geométrica Neón",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_006.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_006.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 880.0,
                        fechaCreacion: "2025-02-12"
                    }
                ]
            }
        ],
        encargos: [
            {
                idEncargo: "EN02",
                idEmpresa: empresaIds.EM02,
                razonSocial: "Urban Games Studio E.I.R.L.",
                nombreEncargo: "Arte Conceptual Nivel 4",
                descripcionEncargo: "Escenario principal nocturno y props ambientales para nivel 4 de videojuego indie.",
                estadoEncargo: "En proceso",
                avances: [
                    {
                        fechaAvance: "2025-03-24",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en02_v1.png",
                        retroalimentacion: "Buena atmósfera e iluminación, ajustar contraste en primer plano."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE02",
                razonSocial: "Urban Games Studio E.I.R.L.",
                calificacion: 4,
                comentario: "Muy buen arte conceptual, comunicación clara durante el avance."
            }
        ]
    },
    {
        _id: artistaIds.AR03,
        nombre: "Diego",
        apellido: "Salazar",
        nombreArtistico: "DiegoPincel",
        dni: "71200003",
        correo: "diego.salazar@trazomatch.pe",
        contrasena: "hash_password_03",
        teléfono: "991100003",
        biografía: "Muralista e ilustrador geométrico con inspiración en textilería precolombina.",
        estáVerificado: true,
        calificaciónPromedio: 0.0,
        totalResenas: 0,
        redesSociales: [
            {
                nombreRedSocial: "Instagram",
                link: "https://instagram.com/diegopincel"
            }
        ],
        portafolios: [
            {
                idPortafolio: "PO04",
                nombrePortafolio: "Geometría Andina Contemporánea",
                descripcion: "Composiciones vectoriales de alto contraste para espacios y marcas.",
                obras: [
                    {
                        idObra: "OB07",
                        nombreObra: "Ritmo Andino Abstracto",
                        descripcion: "Patrón geométrico inspirado en iconografía Chavín y Paracas.",
                        tipoRecurso: "Vector",
                        tipoTecnica: "Vectorial",
                        estilo: "Geométrico",
                        paletaColores: "Terracota, Mostaza, Azul",
                        tipografiaAsociada: "Slab Serif",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_007.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_007.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 580.0,
                        fechaCreacion: "2025-02-25"
                    }
                ]
            }
        ],
        encargos: [],
        resenas: []
    },
    {
        _id: artistaIds.AR04,
        nombre: "Lucía",
        apellido: "Paredes",
        nombreArtistico: "LucíaBoceto",
        dni: "71200004",
        correo: "lucia.paredes@trazomatch.pe",
        contrasena: "hash_password_04",
        teléfono: "991100004",
        biografía: "Ilustradora infantil y juvenil con enfoque en narrativa visual y acuarela.",
        estáVerificado: false,
        calificaciónPromedio: 4.0,
        totalResenas: 1,
        redesSociales: [
            {
                nombreRedSocial: "Instagram",
                link: "https://instagram.com/luciaboceto"
            },
            {
                nombreRedSocial: "Behance",
                link: "https://behance.net/luciaboceto"
            }
        ],
        portafolios: [
            {
                idPortafolio: "PO05",
                nombrePortafolio: "Cuentos del Bosque",
                descripcion: "Personajes y escenarios cálidos para literatura infantil.",
                obras: [
                    {
                        idObra: "OB09",
                        nombreObra: "Zorro Curioso",
                        descripcion: "Personaje de zorro andino explorando entre arbustos.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Tinta y Color Digital",
                        estilo: "Editorial Infantil",
                        paletaColores: "Naranja, Marrón, Verde",
                        tipografiaAsociada: "Redondeada Infantil",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_009.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_009.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 350.0,
                        fechaCreacion: "2025-02-05"
                    },
                    {
                        idObra: "OB10",
                        nombreObra: "Búho Lector",
                        descripcion: "Ilustración interior de búho sobre pila de libros antiguos.",
                        tipoRecurso: "Imagen",
                        tipoTecnica: "Tinta y Color Digital",
                        estilo: "Editorial Infantil",
                        paletaColores: "Azul Noche, Ocre, Beige",
                        tipografiaAsociada: "Serif Editorial",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_010.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_010.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 370.0,
                        fechaCreacion: "2025-02-14"
                    }
                ]
            }
        ],
        encargos: [
            {
                idEncargo: "EN04",
                idEmpresa: empresaIds.EM04,
                razonSocial: "Editorial Sur Libros S.A.C.",
                nombreEncargo: "Ilustraciones Cuento Bosque",
                descripcionEncargo: "Cinco ilustraciones interiores a doble página para libro de cuentos infantiles.",
                estadoEncargo: "En revisión",
                avances: [
                    {
                        fechaAvance: "2025-03-30",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en04_v2.png",
                        retroalimentacion: "Personajes muy expresivos, realizar ajuste cálido en tonos del fondo."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE05",
                razonSocial: "Editorial Sur Libros S.A.C.",
                calificacion: 4,
                comentario: "Personajes muy expresivos, solo faltaron pequeños ajustes de color."
            }
        ]
    },
    {
        _id: artistaIds.AR05,
        nombre: "Bruno",
        apellido: "Delgado",
        nombreArtistico: "BrunoGráfica",
        dni: "71200005",
        correo: "bruno.delgado@trazomatch.pe",
        contrasena: "hash_password_05",
        teléfono: "991100005",
        biografía: "Diseñador gráfico e ilustrador retro-futurista para industria musical y gaming.",
        estáVerificado: true,
        calificaciónPromedio: 3.0,
        totalResenas: 1,
        redesSociales: [
            {
                nombreRedSocial: "Instagram",
                link: "https://instagram.com/brunografica"
            },
            {
                nombreRedSocial: "Behance",
                link: "https://behance.net/brunografica"
            },
            {
                nombreRedSocial: "Dribbble",
                link: "https://dribbble.com/brunografica"
            }
        ],
        portafolios: [
            {
                idPortafolio: "PO06",
                nombrePortafolio: "Estética Synthwave y Vinilos",
                descripcion: "Portadas musicales e interfaces con estética retro de los 80.",
                obras: [
                    {
                        idObra: "OB11",
                        nombreObra: "Synthwave 1984",
                        descripcion: "Horizonte digital neón con sol retro y rejilla perspectiva.",
                        tipoRecurso: "Vector",
                        tipoTecnica: "Vectorial",
                        estilo: "Retro 80s",
                        paletaColores: "Fucsia, Violeta, Cian",
                        tipografiaAsociada: "Retro Display 80s",
                        urlImagen: "https://cdn.trazomatch.pe/obras/ob_011.png",
                        urlPruebaAutoria: "https://cdn.trazomatch.pe/pruebas/autoria_ob_011.zip",
                        certificadoHumano: true,
                        esLicenciable: true,
                        precioBase: 450.0,
                        fechaCreacion: "2025-03-01"
                    }
                ]
            }
        ],
        encargos: [
            {
                idEncargo: "EN09",
                idEmpresa: empresaIds.EM05,
                razonSocial: "Ritmo Indie Producciones S.A.C.",
                nombreEncargo: "Identidad Visual Álbum",
                descripcionEncargo: "Arte de portada de vinilo y banners promocionales con estética synthwave.",
                estadoEncargo: "En revisión",
                avances: [
                    {
                        fechaAvance: "2025-04-04",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en09_v1.png",
                        retroalimentacion: "Revisar tipografía del título principal en versión cuadrada."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE06",
                razonSocial: "Ritmo Indie Producciones S.A.C.",
                calificacion: 3,
                comentario: "Buen estilo retro, aunque los tiempos de revisión se extendieron."
            }
        ]
    }
]);

// 2. COLECCIÓN: C_Empresa
db.C_Empresa.insertMany([
    {
        _id: empresaIds.EM01,
        razonSocial: "Cervecería Artesanal Andes S.A.C.",
        ruc: "20601100011",
        correo: "contacto@andesbrew.pe",
        contrasena: "hash_empresa_01",
        teléfono: "992200011",
        nombreRepresentante: "Carlos Espinoza",
        encargos: [
            {
                idEncargo: "EN01",
                idArtista: artistaIds.AR01,
                nombreArtistico: "ValeTrazo",
                nombreEncargo: "Etiqueta Edición Andina",
                descripcionEncargo: "Diseño de ilustración botánica envolvente para botella de cerveza artesanal edición limitada.",
                estadoEncargo: "Terminado",
                avances: [
                    {
                        fechaAvance: "2025-03-08",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en01_v1.png",
                        retroalimentacion: "Boceto aprobado, proceder con paleta final."
                    },
                    {
                        fechaAvance: "2025-03-17",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en01_final.png",
                        retroalimentacion: "Arte final aprobado para impresión."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE01",
                idArtista: artistaIds.AR01,
                calificacion: 5,
                comentario: "Excelente nivel de detalle y entrega puntual en el encargo."
            }
        ],
        licencias: [
            {
                idLicencia: "LI01",
                tipoLicencia: "Exclusiva",
                urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_001.pdf",
                fechaEmision: "2025-03-01",
                fechaVencimiento: "2026-03-01",
                obrasLicenciadas: [
                    {
                        idObra: "OB01",
                        nombreObra: "Cantuta del Alba"
                    },
                    {
                        idObra: "OB02",
                        nombreObra: "Rama de Eucalipto"
                    }
                ]
            }
        ]
    },
    {
        _id: empresaIds.EM02,
        razonSocial: "Urban Games Studio E.I.R.L.",
        ruc: "20601100012",
        correo: "hola@urbangames.io",
        contrasena: "hash_empresa_02",
        teléfono: "992200012",
        nombreRepresentante: "Andrea Morales",
        encargos: [
            {
                idEncargo: "EN02",
                idArtista: artistaIds.AR02,
                nombreArtistico: "CamilaChroma",
                nombreEncargo: "Arte Conceptual Nivel 4",
                descripcionEncargo: "Escenario principal nocturno y props ambientales para nivel 4 de videojuego indie.",
                estadoEncargo: "En proceso",
                avances: [
                    {
                        fechaAvance: "2025-03-24",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en02_v1.png",
                        retroalimentacion: "Buena atmósfera e iluminación, ajustar contraste en primer plano."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE02",
                idArtista: artistaIds.AR02,
                calificacion: 4,
                comentario: "Muy buen arte conceptual, comunicación clara durante el avance."
            }
        ],
        licencias: [
            {
                idLicencia: "LI02",
                tipoLicencia: "No Exclusiva",
                urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_002.pdf",
                fechaEmision: "2025-03-05",
                fechaVencimiento: "2026-03-01",
                obrasLicenciadas: [
                    {
                        idObra: "OB05",
                        nombreObra: "Ciudad Orbital 09"
                    },
                    {
                        idObra: "OB06",
                        nombreObra: "Mercado Cibernético"
                    }
                ]
            }
        ]
    },
    {
        _id: empresaIds.EM03,
        razonSocial: "Kawsay Foods S.A.",
        ruc: "20601100013",
        correo: "marcas@kawsayfoods.com",
        contrasena: "hash_empresa_03",
        teléfono: "992200013",
        nombreRepresentante: "Jorge Huamán",
        encargos: [
            {
                idEncargo: "EN03",
                idArtista: artistaIds.AR01,
                nombreArtistico: "ValeTrazo",
                nombreEncargo: "Serie de Granos Ancestrales",
                descripcionEncargo: "Tres ilustraciones de quinua, kiwicha y cañihua para línea de empaques exportables.",
                estadoEncargo: "Terminado",
                avances: [
                    {
                        fechaAvance: "2025-03-28",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en03_final.png",
                        retroalimentacion: "Colores y texturas conformes con la identidad de marca."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE03",
                idArtista: artistaIds.AR01,
                calificacion: 5,
                comentario: "Las ilustraciones botánicas elevaron mucho la presentación del producto."
            }
        ],
        licencias: [
            {
                idLicencia: "LI03",
                tipoLicencia: "Exclusiva",
                urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_003.pdf",
                fechaEmision: "2025-03-10",
                fechaVencimiento: "2025-09-10",
                obrasLicenciadas: [
                    {
                        idObra: "OB03",
                        nombreObra: "Hojas de Quinua"
                    },
                    {
                        idObra: "OB04",
                        nombreObra: "Flor de Papa Nativa"
                    }
                ]
            }
        ]
    },
    {
        _id: empresaIds.EM04,
        razonSocial: "Editorial Sur Libros S.A.C.",
        ruc: "20601100014",
        correo: "editorial@surlibros.pe",
        contrasena: "hash_empresa_04",
        teléfono: "992200014",
        nombreRepresentante: "Patricia Ríos",
        encargos: [
            {
                idEncargo: "EN04",
                idArtista: artistaIds.AR04,
                nombreArtistico: "LucíaBoceto",
                nombreEncargo: "Ilustraciones Cuento Bosque",
                descripcionEncargo: "Cinco ilustraciones interiores a doble página para libro de cuentos infantiles.",
                estadoEncargo: "En revisión",
                avances: [
                    {
                        fechaAvance: "2025-03-30",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en04_v2.png",
                        retroalimentacion: "Personajes muy expresivos, realizar ajuste cálido en tonos del fondo."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE05",
                idArtista: artistaIds.AR04,
                calificacion: 4,
                comentario: "Personajes muy expresivos, solo faltaron pequeños ajustes de color."
            }
        ],
        licencias: [
            {
                idLicencia: "LI04",
                tipoLicencia: "Temporal",
                urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_004.pdf",
                fechaEmision: "2025-03-15",
                fechaVencimiento: "2026-03-01",
                obrasLicenciadas: [
                    {
                        idObra: "OB08",
                        nombreObra: "Bosque de Queñuales"
                    }
                ]
            }
        ]
    },
    {
        _id: empresaIds.EM05,
        razonSocial: "Ritmo Indie Producciones S.A.C.",
        ruc: "20601100019",
        correo: "hola@ritmoindie.fm",
        contrasena: "hash_empresa_05",
        teléfono: "992200019",
        nombreRepresentante: "Miguel Flores",
        encargos: [
            {
                idEncargo: "EN09",
                idArtista: artistaIds.AR05,
                nombreArtistico: "BrunoGráfica",
                nombreEncargo: "Identidad Visual Álbum",
                descripcionEncargo: "Arte de portada de vinilo y banners promocionales con estética synthwave.",
                estadoEncargo: "En revisión",
                avances: [
                    {
                        fechaAvance: "2025-04-04",
                        urlEntregable: "https://cdn.trazomatch.pe/avances/en09_v1.png",
                        retroalimentacion: "Revisar tipografía del título principal en versión cuadrada."
                    }
                ]
            }
        ],
        resenas: [
            {
                idResena: "RE06",
                idArtista: artistaIds.AR05,
                calificacion: 3,
                comentario: "Buen estilo retro, aunque los tiempos de revisión se extendieron."
            }
        ],
        licencias: [
            {
                idLicencia: "LI08",
                tipoLicencia: "Exclusiva",
                urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_008.pdf",
                fechaEmision: "2025-04-05",
                fechaVencimiento: "2026-04-05",
                obrasLicenciadas: [
                    {
                        idObra: "OB11",
                        nombreObra: "Synthwave 1984"
                    }
                ]
            }
        ]
    }
]);

// 3. COLECCIÓN: C_Pago
db.C_Pago.insertMany([
    {
        _id: pagoIds.PA01,
        monto: 810.0,
        estadoPago: "Completado",
        fechaPago: ISODate("2025-03-01T00:00:00Z"),
        idEmpresa: empresaIds.EM01,
        idArtista: artistaIds.AR01,
        licencia: {
            idLicencia: "LI01",
            tipoLicencia: "Exclusiva",
            fechaEmision: "2025-03-01",
            fechaVencimiento: "2026-03-01"
        }
    },
    {
        _id: pagoIds.PA02,
        monto: 1830.0,
        estadoPago: "Completado",
        fechaPago: ISODate("2025-03-05T00:00:00Z"),
        idEmpresa: empresaIds.EM02,
        idArtista: artistaIds.AR02,
        licencia: {
            idLicencia: "LI02",
            tipoLicencia: "No Exclusiva",
            fechaEmision: "2025-03-05",
            fechaVencimiento: "2026-03-01"
        }
    },
    {
        _id: pagoIds.PA03,
        monto: 600.0,
        estadoPago: "Completado",
        fechaPago: ISODate("2025-03-18T00:00:00Z"),
        idEmpresa: empresaIds.EM01,
        idArtista: artistaIds.AR01,
        encargo: {
            idEncargo: "EN01",
            nombreEncargo: "Etiqueta Edición Andina",
            estadoEncargo: "Terminado"
        }
    },
    {
        _id: pagoIds.PA04,
        monto: 500.0,
        estadoPago: "Pendiente",
        fechaPago: ISODate("2025-03-22T00:00:00Z"),
        idEmpresa: empresaIds.EM02,
        idArtista: artistaIds.AR02,
        encargo: {
            idEncargo: "EN02",
            nombreEncargo: "Arte Conceptual Nivel 4",
            estadoEncargo: "En proceso"
        }
    },
    {
        _id: pagoIds.PA05,
        monto: 450.0,
        estadoPago: "Rechazado",
        fechaPago: ISODate("2025-04-05T00:00:00Z"),
        idEmpresa: empresaIds.EM05,
        idArtista: artistaIds.AR05,
        licencia: {
            idLicencia: "LI08",
            tipoLicencia: "Exclusiva",
            fechaEmision: "2025-04-05",
            fechaVencimiento: "2026-04-05"
        }
    }
]);