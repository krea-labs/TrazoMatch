// TrazoMatch - Non-relational Database Creation & Insertion Script
const db = db.getSiblingDB("TrazoMatch_NoSQL_DB");

// 1. COLECCIÓN: C_Artista (Aplica Subset Pattern en resenas)

db.C_Artista.insertMany([
    {
        "_id": "AR01",
        "nombre": "Valeria",
        "apellido": "Quispe",
        "nombreArtístico": "ValeTrazo",
        "dni": "71200001",
        "correo": "valeria.quispe@trazomatch.pe",
        "contrasena": "hash_password_01",
        "teléfono": "991100001",
        "biografía": "Ilustradora botánica y editorial enfocada en flora nativa peruana.",
        "estáVerificado": true,
        "calificaciónPromedio": 4.9,
        "totalResenas": 48,
        "redesSociales": [
            {
                "nombreRedSocial": "Instagram",
                "link": "https://instagram.com/valetrazo"
            },
            {
                "nombreRedSocial": "Behance",
                "link": "https://behance.net/valetrazo"
            }
        ],
        "portafolios": [
            {
                "idPortafolio": "PO01",
                "nombrePortafolio": "Flora Andina y Botánica",
                "descripción": "Colección de ilustraciones botánicas de especies nativas del Perú.",
                "obras": [
                    {
                        "idObra": "OB01",
                        "nombreObra": "Cantuta del Alba",
                        "descripción": "Ilustración botánica detallada de la flor nacional del Perú.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Acuarela Digital",
                        "estilo": "Botánico",
                        "paletaColores": "Rojo, Amarillo, Verde",
                        "tipografiaAsociada": "Serif Clásica",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_001.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_001.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 450.0,
                        "fechaCreación": "2025-01-15"
                    },
                    {
                        "idObra": "OB02",
                        "nombreObra": "Rama de Eucalipto",
                        "descripción": "Estudio minimalista de hojas de eucalipto andino.",
                        "tipoRecurso": "Vector",
                        "tipoTécnica": "Vectorial",
                        "estilo": "Minimalista",
                        "paletaColores": "Verde Salvia, Blanco",
                        "tipografiaAsociada": "Sans Serif Limpia",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_002.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_002.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 360.0,
                        "fechaCreación": "2025-02-02"
                    },
                    {
                        "idObra": "OB08",
                        "nombreObra": "Bosque de Quenuales",
                        "descripción": "Escena panorámica de bosque andino al amanecer.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Acuarela Digital",
                        "estilo": "Editorial Infantil",
                        "paletaColores": "Verde Bosque, Dorado, Crema",
                        "tipografiaAsociada": "Manuscrita Orgánica",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_008.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_008.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 550.0,
                        "fechaCreación": "2025-01-28"
                    }
                ]
            },
            {
                "idPortafolio": "PO02",
                "nombrePortafolio": "Granos y Cultivos",
                "descripción": "Serie comercial para empaques de alimentos orgánicos.",
                "obras": [
                    {
                        "idObra": "OB03",
                        "nombreObra": "Hojas de Quinua",
                        "descripción": "Ilustración orgánica de espigas de quinua real.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Acuarela Digital",
                        "estilo": "Botánico",
                        "paletaColores": "Dorado, Ocre, Verde",
                        "tipografiaAsociada": "Serif Rústica",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_003.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_003.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 320.0,
                        "fechaCreación": "2025-02-10"
                    },
                    {
                        "idObra": "OB04",
                        "nombreObra": "Flor de Papa Nativa",
                        "descripción": "Detalle cromático de floración altoandina.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Ilustración Digital",
                        "estilo": "Naturalista",
                        "paletaColores": "Morado, Amarillo, Verde",
                        "tipografiaAsociada": "Sans Serif Moderna",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_004.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_004.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 390.0,
                        "fechaCreación": "2025-02-18"
                    }
                ]
            }
        ],
        "encargos": [
            {
                "idEncargo": "EN01",
                "idEmpresa": "EM01",
                "razónSocial": "Cervecería Artesanal Andes S.A.C.",
                "nombreEncargo": "Etiqueta Edición Andina",
                "descripciónEncargo": "Diseno de ilustración botánica envolvente para botella de cerveza artesanal edición limitada.",
                "estadoEncargo": "Terminado",
                "avances": [
                    {
                        "fechaAvance": "2025-03-08",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en01_v1.png",
                        "retroalimentación": "Boceto aprobado, proceder con paleta final."
                    },
                    {
                        "fechaAvance": "2025-03-17",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en01_final.png",
                        "retroalimentación": "Arte final aprobado para impresión."
                    }
                ]
            },
            {
                "idEncargo": "EN03",
                "idEmpresa": "EM03",
                "razónSocial": "Kawsay Foods S.A.",
                "nombreEncargo": "Serie de Granos Ancestrales",
                "descripciónEncargo": "Tres ilustraciones de quinua, kiwicha y canihua para línea de empaques exportables.",
                "estadoEncargo": "Terminado",
                "avances": [
                    {
                        "fechaAvance": "2025-03-28",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en03_final.png",
                        "retroalimentación": "Colores y texturas conformes con la identidad de marca."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE01",
                "razónSocial": "Cervecería Artesanal Andes S.A.C.",
                "calificación": 5,
                "comentario": "Excelente nivel de detalle y entrega puntual en el encargo."
            },
            {
                "idResena": "RE03",
                "razónSocial": "Kawsay Foods S.A.",
                "calificación": 5,
                "comentario": "Las ilustraciones botánicas elevaron mucho la presentación del producto."
            },
            {
                "idResena": "RE07",
                "razónSocial": "Natura Cosmética Perú S.A.C.",
                "calificación": 5,
                "comentario": "Trazo impecable y gran dominio de especies botánicas locales."
            },
            {
                "idResena": "RE08",
                "razónSocial": "BioInfusiones del Valle E.I.R.L.",
                "calificación": 5,
                "comentario": "Superó nuestras expectativas para la línea de empaques orgánicos."
            }
        ]
    },
    {
        "_id": "AR02",
        "nombre": "Camila",
        "apellido": "Mendoza",
        "nombreArtístico": "CamilaChroma",
        "dni": "71200002",
        "correo": "camila.mendoza@trazomatch.pe",
        "contrasena": "hash_password_02",
        "teléfono": "991100002",
        "biografía": "Concept artist especializada en escenarios sci-fi y diseno de personajes para videojuegos.",
        "estáVerificado": true,
        "calificaciónPromedio": 4.0,
        "totalResenas": 1,
        "redesSociales": [
            {
                "nombreRedSocial": "Instagram",
                "link": "https://instagram.com/camilachroma"
            },
            {
                "nombreRedSocial": "ArtStation",
                "link": "https://artstation.com/camilachroma"
            },
            {
                "nombreRedSocial": "Twitter",
                "link": "https://twitter.com/camilachroma"
            }
        ],
        "portafolios": [
            {
                "idPortafolio": "PO03",
                "nombrePortafolio": "Mundos Cyberpunk y Sci-Fi",
                "descripción": "Arte conceptual de entornos futuristas y arquitectura orbital.",
                "obras": [
                    {
                        "idObra": "OB05",
                        "nombreObra": "Ciudad Orbital 09",
                        "descripción": "Vista panorámica de estación espacial comercial.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Pintura Digital",
                        "estilo": "Sci-Fi",
                        "paletaColores": "Cian, Azul Marino, Naranja",
                        "tipografiaAsociada": "Display Futurista",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_005.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_005.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 950.0,
                        "fechaCreación": "2025-01-20"
                    },
                    {
                        "idObra": "OB06",
                        "nombreObra": "Mercado Cibernético",
                        "descripción": "Callejón nocturno iluminado por letreros holográficos.",
                        "tipoRecurso": "Textura",
                        "tipoTécnica": "Pintura Digital",
                        "estilo": "Cyberpunk",
                        "paletaColores": "Magenta, Neón, Negro",
                        "tipografiaAsociada": "Geométrica Neón",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_006.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_006.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 880.0,
                        "fechaCreación": "2025-02-12"
                    }
                ]
            }
        ],
        "encargos": [
            {
                "idEncargo": "EN02",
                "idEmpresa": "EM02",
                "razónSocial": "Urban Games Studio E.I.R.L.",
                "nombreEncargo": "Arte Conceptual Nivel 4",
                "descripciónEncargo": "Escenario principal nocturno y props ambientales para nivel 4 de videojuego indie.",
                "estadoEncargo": "En proceso",
                "avances": [
                    {
                        "fechaAvance": "2025-03-24",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en02_v1.png",
                        "retroalimentación": "Buena atmósfera e iluminación, ajustar contraste en primer plano."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE02",
                "razónSocial": "Urban Games Studio E.I.R.L.",
                "calificación": 4,
                "comentario": "Muy buen arte conceptual, comunicación clara durante el avance."
            }
        ]
    },
    {
        "_id": "AR03",
        "nombre": "Diego",
        "apellido": "Salazar",
        "nombreArtístico": "DiegoPincel",
        "dni": "71200003",
        "correo": "diego.salazar@trazomatch.pe",
        "contrasena": "hash_password_03",
        "teléfono": "991100003",
        "biografía": "Muralista e ilustrador geométrico con inspiración en textilería precolombina.",
        "estáVerificado": true,
        "calificaciónPromedio": 0.0,
        "totalResenas": 0,
        "redesSociales": [
            {
                "nombreRedSocial": "Instagram",
                "link": "https://instagram.com/diegopincel"
            }
        ],
        "portafolios": [
            {
                "idPortafolio": "PO04",
                "nombrePortafolio": "Geometría Andina Contemporánea",
                "descripción": "Composiciones vectoriales de alto contraste para espacios y marcas.",
                "obras": [
                    {
                        "idObra": "OB07",
                        "nombreObra": "Ritmo Andino Abstracto",
                        "descripción": "Patrón geométrico inspirado en iconografía Chavín y Paracas.",
                        "tipoRecurso": "Vector",
                        "tipoTécnica": "Vectorial",
                        "estilo": "Geométrico",
                        "paletaColores": "Terracota, Mostaza, Azul",
                        "tipografiaAsociada": "Slab Serif",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_007.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_007.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 580.0,
                        "fechaCreación": "2025-02-25"
                    }
                ]
            }
        ],
        "encargos": [],
        "resenas": []
    },
    {
        "_id": "AR04",
        "nombre": "Lucía",
        "apellido": "Paredes",
        "nombreArtístico": "LucíaBoceto",
        "dni": "71200004",
        "correo": "lucia.paredes@trazomatch.pe",
        "contrasena": "hash_password_04",
        "teléfono": "991100004",
        "biografía": "Ilustradora infantil y juvenil con enfoque en narrativa visual y acuarela.",
        "estáVerificado": false,
        "calificaciónPromedio": 4.0,
        "totalResenas": 1,
        "redesSociales": [
            {
                "nombreRedSocial": "Instagram",
                "link": "https://instagram.com/luciaboceto"
            },
            {
                "nombreRedSocial": "Behance",
                "link": "https://behance.net/luciaboceto"
            }
        ],
        "portafolios": [
            {
                "idPortafolio": "PO05",
                "nombrePortafolio": "Cuentos del Bosque",
                "descripción": "Personajes y escenarios cálidos para literatura infantil.",
                "obras": [
                    {
                        "idObra": "OB09",
                        "nombreObra": "Zorro Curioso",
                        "descripción": "Personaje de zorro andino explorando entre arbustos.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Tinta y Color Digital",
                        "estilo": "Editorial Infantil",
                        "paletaColores": "Naranja, Marrón, Verde",
                        "tipografiaAsociada": "Redondeada Infantil",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_009.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_009.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 350.0,
                        "fechaCreación": "2025-02-05"
                    },
                    {
                        "idObra": "OB10",
                        "nombreObra": "Búho Lector",
                        "descripción": "Ilustración interior de búho sobre pila de libros antiguos.",
                        "tipoRecurso": "Imagen",
                        "tipoTécnica": "Tinta y Color Digital",
                        "estilo": "Editorial Infantil",
                        "paletaColores": "Azul Noche, Ocre, Beige",
                        "tipografiaAsociada": "Serif Editorial",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_010.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_010.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 370.0,
                        "fechaCreación": "2025-02-14"
                    }
                ]
            }
        ],
        "encargos": [
            {
                "idEncargo": "EN04",
                "idEmpresa": "EM04",
                "razónSocial": "Editorial Sur Libros S.A.C.",
                "nombreEncargo": "Ilustraciones Cuento Bosque",
                "descripciónEncargo": "Cinco ilustraciones interiores a doble página para libro de cuentos infantiles.",
                "estadoEncargo": "En revisión",
                "avances": [
                    {
                        "fechaAvance": "2025-03-30",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en04_v2.png",
                        "retroalimentación": "Personajes muy expresivos, realizar ajuste cálido en tonos del fondo."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE05",
                "razónSocial": "Editorial Sur Libros S.A.C.",
                "calificación": 4,
                "comentario": "Personajes muy expresivos, solo faltaron pequenos ajustes de color."
            }
        ]
    },
    {
        "_id": "AR05",
        "nombre": "Bruno",
        "apellido": "Delgado",
        "nombreArtístico": "BrunoGráfica",
        "dni": "71200005",
        "correo": "bruno.delgado@trazomatch.pe",
        "contrasena": "hash_password_05",
        "teléfono": "991100005",
        "biografía": "Disenador gráfico e ilustrador retro-futurista para industria musical y gaming.",
        "estáVerificado": true,
        "calificaciónPromedio": 3.0,
        "totalResenas": 1,
        "redesSociales": [
            {
                "nombreRedSocial": "Instagram",
                "link": "https://instagram.com/brunografica"
            },
            {
                "nombreRedSocial": "Behance",
                "link": "https://behance.net/brunografica"
            },
            {
                "nombreRedSocial": "Dribbble",
                "link": "https://dribbble.com/brunografica"
            }
        ],
        "portafolios": [
            {
                "idPortafolio": "PO06",
                "nombrePortafolio": "Estética Synthwave y Vinilos",
                "descripción": "Portadas musicales e interfaces con estética retro de los 80.",
                "obras": [
                    {
                        "idObra": "OB11",
                        "nombreObra": "Synthwave 1984",
                        "descripción": "Horizonte digital neón con sol retro y rejilla perspectiva.",
                        "tipoRecurso": "Vector",
                        "tipoTécnica": "Vectorial",
                        "estilo": "Retro 80s",
                        "paletaColores": "Fucsia, Violeta, Cian",
                        "tipografiaAsociada": "Retro Display 80s",
                        "urlImagen": "https://cdn.trazomatch.pe/obras/ob_011.png",
                        "urlPruebaAutoria": "https://cdn.trazomatch.pe/pruebas/autoria_ob_011.zip",
                        "certificadoHumano": true,
                        "esLicenciable": true,
                        "precioBase": 450.0,
                        "fechaCreación": "2025-03-01"
                    }
                ]
            }
        ],
        "encargos": [
            {
                "idEncargo": "EN09",
                "idEmpresa": "EM05",
                "razónSocial": "Ritmo Indie Producciones S.A.C.",
                "nombreEncargo": "Identidad Visual Álbum",
                "descripciónEncargo": "Arte de portada de vinilo y banners promocionales con estética synthwave.",
                "estadoEncargo": "En revisión",
                "avances": [
                    {
                        "fechaAvance": "2025-04-04",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en09_v1.png",
                        "retroalimentación": "Revisar tipografía del título principal en versión cuadrada."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE06",
                "razónSocial": "Ritmo Indie Producciones S.A.C.",
                "calificación": 3,
                "comentario": "Buen estilo retro, aunque los tiempos de revisión se extendieron."
            }
        ]
    }
]);


// 2. COLECCIÓN: C_Empresa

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
                "descripciónEncargo": "Diseno de ilustración botánica envolvente para botella de cerveza artesanal edición limitada.",
                "estadoEncargo": "Terminado",
                "avances": [
                    {
                        "fechaAvance": "2025-03-08",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en01_v1.png",
                        "retroalimentación": "Boceto aprobado, proceder con paleta final."
                    },
                    {
                        "fechaAvance": "2025-03-17",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en01_final.png",
                        "retroalimentación": "Arte final aprobado para impresión."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE01",
                "idArtista": "AR01",
                "calificación": 5,
                "comentario": "Excelente nivel de detalle y entrega puntual en el encargo.",
                "fechaResena": "2025-03-20"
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
                "descripciónEncargo": "Escenario principal nocturno y props ambientales para nivel 4 de videojuego indie.",
                "estadoEncargo": "En proceso",
                "avances": [
                    {
                        "fechaAvance": "2025-03-24",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en02_v1.png",
                        "retroalimentación": "Buena atmósfera e iluminación, ajustar contraste en primer plano."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE02",
                "idArtista": "AR02",
                "calificación": 4,
                "comentario": "Muy buen arte conceptual, comunicación clara durante el avance.",
                "fechaResena": "2025-03-26"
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
                "descripciónEncargo": "Tres ilustraciones de quinua, kiwicha y canihua para línea de empaques exportables.",
                "estadoEncargo": "Terminado",
                "avances": [
                    {
                        "fechaAvance": "2025-03-28",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en03_final.png",
                        "retroalimentación": "Colores y texturas conformes con la identidad de marca."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE03",
                "idArtista": "AR01",
                "calificación": 5,
                "comentario": "Las ilustraciones botánicas elevaron mucho la presentación del producto.",
                "fechaResena": "2025-03-30"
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
                "descripciónEncargo": "Cinco ilustraciones interiores a doble página para libro de cuentos infantiles.",
                "estadoEncargo": "En revisión",
                "avances": [
                    {
                        "fechaAvance": "2025-03-30",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en04_v2.png",
                        "retroalimentación": "Personajes muy expresivos, realizar ajuste cálido en tonos del fondo."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE05",
                "idArtista": "AR04",
                "calificación": 4,
                "comentario": "Personajes muy expresivos, solo faltaron pequenos ajustes de color.",
                "fechaResena": "2025-04-02"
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
                        "nombreObra": "Bosque de Quenuales"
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
                "descripciónEncargo": "Arte de portada de vinilo y banners promocionales con estética synthwave.",
                "estadoEncargo": "En revisión",
                "avances": [
                    {
                        "fechaAvance": "2025-04-04",
                        "urlEntregable": "https://cdn.trazomatch.pe/avances/en09_v1.png",
                        "retroalimentación": "Revisar tipografía del título principal en versión cuadrada."
                    }
                ]
            }
        ],
        "resenas": [
            {
                "idResena": "RE06",
                "idArtista": "AR05",
                "calificación": 3,
                "comentario": "Buen estilo retro, aunque los tiempos de revisión se extendieron.",
                "fechaResena": "2025-04-07"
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

// 3. COLECCIÓN: C_Pago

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

// 4. COLECCIÓN: C_Resena (Historial completo del Subset Pattern)

db.C_Resena.insertMany([
    {
        "_id": "RE01",
        "idArtista": "AR01",
        "idEmpresa": "EM01",
        "razónSocial": "Cervecería Artesanal Andes S.A.C.",
        "calificación": 5,
        "comentario": "Excelente nivel de detalle y entrega puntual en el encargo.",
        "fechaResena": "2025-03-20"
    },
    {
        "_id": "RE02",
        "idArtista": "AR02",
        "idEmpresa": "EM02",
        "razónSocial": "Urban Games Studio E.I.R.L.",
        "calificación": 4,
        "comentario": "Muy buen arte conceptual, comunicación clara durante el avance.",
        "fechaResena": "2025-03-26"
    },
    {
        "_id": "RE03",
        "idArtista": "AR01",
        "idEmpresa": "EM03",
        "razónSocial": "Kawsay Foods S.A.",
        "calificación": 5,
        "comentario": "Las ilustraciones botánicas elevaron mucho la presentación del producto.",
        "fechaResena": "2025-03-30"
    },
    {
        "_id": "RE05",
        "idArtista": "AR04",
        "idEmpresa": "EM04",
        "razónSocial": "Editorial Sur Libros S.A.C.",
        "calificación": 4,
        "comentario": "Personajes muy expresivos, solo faltaron pequenos ajustes de color.",
        "fechaResena": "2025-04-02"
    },
    {
        "_id": "RE06",
        "idArtista": "AR05",
        "idEmpresa": "EM05",
        "razónSocial": "Ritmo Indie Producciones S.A.C.",
        "calificación": 3,
        "comentario": "Buen estilo retro, aunque los tiempos de revisión se extendieron.",
        "fechaResena": "2025-04-07"
    },
    {
        "_id": "RE07",
        "idArtista": "AR01",
        "idEmpresa": "EM06",
        "razónSocial": "Natura Cosmética Perú S.A.C.",
        "calificación": 5,
        "comentario": "Trazo impecable y gran dominio de especies botánicas locales.",
        "fechaResena": "2025-02-14"
    },
    {
        "_id": "RE08",
        "idArtista": "AR01",
        "idEmpresa": "EM07",
        "razónSocial": "BioInfusiones del Valle E.I.R.L.",
        "calificación": 5,
        "comentario": "Superó nuestras expectativas para la línea de empaques orgánicos.",
        "fechaResena": "2025-01-29"
    },
    {
        "_id": "RE09",
        "idArtista": "AR01",
        "idEmpresa": "EM08",
        "razónSocial": "Chocolates Amazónicos S.A.",
        "calificación": 4,
        "comentario": "Buena comunicación y adaptación rápida a los ajustes de etiqueta.",
        "fechaResena": "2025-01-12"
    }
]);