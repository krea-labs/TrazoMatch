// ============================================================
// TrazoMatch - Base de datos NO relacional (MongoDB)
// Ids: A01-A10 = idArtista 1-10 | E11-E20 = idEmpresa 11-20
//      O = obra | L = licencia | EN = encargo | P = pago | R = reseña
// Colecciones:
//   C_Artista   -> embebe redes sociales y portafolio; guarda un SUBSET de 3 reseñas
//   C_Empresa   -> embebe el representante
//   C_Obra      -> referencia al artista (idArtista)
//   C_Licencia  -> embebe las obras que cubre (reemplaza T_DetalleLicencia)
//   C_Encargo   -> referencia a la empresa y al artista
//   C_Pago      -> referencia a la licencia o al encargo
//   C_Resena    -> TODAS las reseñas (referencia a empresa y artista)
// ============================================================

use("TrazoMatch_NoSQL_DB");
// ============================================================
// 1. C_Artista
// Los artistas A09 y A10 aún no tienen redes ni obras ni reseñas.
// ultimasResenas guarda solo las 3 más recientes (subset);
// el resto de reseñas está completo en C_Resena.
// ============================================================
db.C_Artista.insertMany([
  {
    _id: "A01",
    nombre: "Valeria",
    apellido: "Quispe",
    nombreArtístico: "ValeTrazo",
    dni: "45120001",
    correo: "valeria.trazo@mail.com",
    contraseña: "PassArt01!",
    teléfono: "981100001",
    biografía: "Ilustradora editorial y botánica con enfoque en flora andina.",
    estáVerificado: true,
    fechaCreación: "2025-01-10",
    redesSociales: [
      { nombreRedSocial: "Instagram", link: "https://instagram.com/valetrazo" },
      { nombreRedSocial: "Behance", link: "https://behance.net/valetrazo" }
    ],
    portafolio: { descripción: "Colección botánica, herbario andino y piezas editoriales." },
    totalResenas: 4,
    promedioCalificacion: 4.5,
    ultimasResenas: [
      { idResena: "R10", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.", calificación: 4,
        comentario: "Buena comunicación y entrega a tiempo.", fechaResena: "2025-04-15" },
      { idResena: "R09", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.", calificación: 4,
        comentario: "Muy buena calidad y buena comunicación.", fechaResena: "2025-04-10" },
      { idResena: "R02", idEmpresa: "E13", razónSocial: "Kawsay Foods S.A.", calificación: 5,
        comentario: "Las ilustraciones botánicas elevaron mucho la presentación del producto.", fechaResena: "2025-03-30" }
    ]
  },
  {
    _id: "A02",
    nombre: "Mateo",
    apellido: "Rojas",
    nombreArtístico: "MateoLienzo",
    dni: "45120002",
    correo: "mateo.lienzo@mail.com",
    contraseña: "PassArt02!",
    teléfono: "981100002",
    biografía: "Pintor al óleo especializado en paisajes urbanos nocturnos.",
    estáVerificado: true,
    fechaCreación: "2025-01-12",
    redesSociales: [
      { nombreRedSocial: "Instagram", link: "https://instagram.com/mateolienzo" }
    ],
    portafolio: { descripción: "Óleos sobre lienzo de calles, neblina y luces de ciudad." },
    totalResenas: 1,
    promedioCalificacion: 5,
    ultimasResenas: [
      { idResena: "R07", idEmpresa: "E18", razónSocial: "EcoEnvases Sostenibles E.I.R.L.", calificación: 5,
        comentario: "La pintura al óleo transmite exactamente la atmósfera buscada.", fechaResena: "2025-04-06" }
    ]
  },
  {
    _id: "A03",
    nombre: "Camila",
    apellido: "Mendoza",
    nombreArtístico: "CamilaChroma",
    dni: "45120003",
    correo: "camila.chroma@mail.com",
    contraseña: "PassArt03!",
    teléfono: "981100003",
    biografía: "Artista digital enfocada en arte conceptual y ciencia ficción.",
    estáVerificado: true,
    fechaCreación: "2025-01-15",
    redesSociales: [
      { nombreRedSocial: "ArtStation", link: "https://artstation.com/camilachroma" },
      { nombreRedSocial: "Instagram", link: "https://instagram.com/camilachroma" }
    ],
    portafolio: { descripción: "Entornos futuristas, naves y mundos de ciencia ficción." },
    totalResenas: 1,
    promedioCalificacion: 4,
    ultimasResenas: [
      { idResena: "R03", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.", calificación: 4,
        comentario: "Muy buen arte conceptual, comunicación clara durante el avance.", fechaResena: "2025-03-26" }
    ]
  },
  {
    _id: "A04",
    nombre: "Diego",
    apellido: "Salazar",
    nombreArtístico: "DiegoPincel",
    dni: "45120004",
    correo: "diego.pincel@mail.com",
    contraseña: "PassArt04!",
    teléfono: "981100004",
    biografía: "Grabador y muralista con estética geométrica contemporánea.",
    estáVerificado: true,
    fechaCreación: "2025-01-18",
    redesSociales: [
      { nombreRedSocial: "Instagram", link: "https://instagram.com/diegopincel" }
    ],
    portafolio: { descripción: "Composición geométrica, linograbado y murales urbanos." },
    totalResenas: 1,
    promedioCalificacion: 5,
    ultimasResenas: [
      { idResena: "R05", idEmpresa: "E15", razónSocial: "NovaTech Soluciones S.A.C.", calificación: 5,
        comentario: "Propuesta geométrica sólida y bien adaptada al espacio.", fechaResena: "2025-03-24" }
    ]
  },
  {
    _id: "A05",
    nombre: "Lucía",
    apellido: "Paredes",
    nombreArtístico: "LucíaBoceto",
    dni: "45120005",
    correo: "lucia.boceto@mail.com",
    contraseña: "PassArt05!",
    teléfono: "981100005",
    biografía: "Ilustradora infantil y creadora de personajes expresivos.",
    estáVerificado: false,
    fechaCreación: "2025-01-20",
    redesSociales: [
      { nombreRedSocial: "Instagram", link: "https://instagram.com/luciaboceto" }
    ],
    portafolio: { descripción: "Personajes tiernos y escenas para cuentos infantiles." },
    totalResenas: 1,
    promedioCalificacion: 4,
    ultimasResenas: [
      { idResena: "R04", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.", calificación: 4,
        comentario: "Personajes muy expresivos, solo faltaron pequeños ajustes de color.", fechaResena: "2025-04-02" }
    ]
  },
  {
    _id: "A06",
    nombre: "Tomás",
    apellido: "Herrera",
    nombreArtístico: "TomásVector",
    dni: "45120006",
    correo: "tomas.vector@mail.com",
    contraseña: "PassArt06!",
    teléfono: "981100006",
    biografía: "Diseñador gráfico e ilustrador de portadas y carteles.",
    estáVerificado: true,
    fechaCreación: "2025-02-01",
    redesSociales: [
      { nombreRedSocial: "Behance", link: "https://behance.net/tomasvector" }
    ],
    portafolio: { descripción: "Gráfica vectorial, afiches culturales y portadas." },
    totalResenas: 1,
    promedioCalificacion: 5,
    ultimasResenas: [
      { idResena: "R06", idEmpresa: "E16", razónSocial: "Solaris Media Group S.A.", calificación: 5,
        comentario: "Entrega rápida y diseño gráfico impecable para el evento.", fechaResena: "2025-04-04" }
    ]
  },
  {
    _id: "A07",
    nombre: "Sofía",
    apellido: "Castro",
    nombreArtístico: "SofíaAcuarela",
    dni: "45120007",
    correo: "sofia.acuarela@mail.com",
    contraseña: "PassArt07!",
    teléfono: "981100007",
    biografía: "Acuarelista de retratos y escenas costeras minimalistas.",
    estáVerificado: false,
    fechaCreación: "2025-02-05",
    redesSociales: [
      { nombreRedSocial: "Instagram", link: "https://instagram.com/sofiaacuarela" }
    ],
    portafolio: { descripción: "Acuarelas ligeras sobre papel de algodón." },
    totalResenas: 0,
    promedioCalificacion: null,
    ultimasResenas: []
  },
  {
    _id: "A08",
    nombre: "Bruno",
    apellido: "Delgado",
    nombreArtístico: "BrunoGráfica",
    dni: "45120008",
    correo: "bruno.grafica@mail.com",
    contraseña: "PassArt08!",
    teléfono: "981100008",
    biografía: "Creador de arte tipográfico y composiciones retro-futuristas.",
    estáVerificado: false,
    fechaCreación: "2025-02-10",
    redesSociales: [
      { nombreRedSocial: "Dribbble", link: "https://dribbble.com/brunografica" }
    ],
    portafolio: { descripción: "Gráfica experimental, tipografía y estética ochentera." },
    totalResenas: 1,
    promedioCalificacion: 3,
    ultimasResenas: [
      { idResena: "R08", idEmpresa: "E19", razónSocial: "Ritmo Indie Producciones S.A.C.", calificación: 3,
        comentario: "Buen estilo retro, aunque los tiempos de revisión se extendieron.", fechaResena: "2025-04-07" }
    ]
  },
  {
    _id: "A09",
    nombre: "Elena",
    apellido: "Vargas",
    nombreArtístico: "ElenaInicia",
    dni: "45120009",
    correo: "elena.nuevo1@mail.com",
    contraseña: "PassArt09!",
    teléfono: "981100009",
    biografía: "Artista emergente preparando su primer catálogo de obras.",
    estáVerificado: false,
    fechaCreación: "2025-02-14",
    redesSociales: [],
    portafolio: { descripción: "Portafolio inicial en construcción." },
    totalResenas: 0,
    promedioCalificacion: null,
    ultimasResenas: []
  },
  {
    _id: "A10",
    nombre: "Hugo",
    apellido: "Navarro",
    nombreArtístico: "HugoBocetos",
    dni: "45120010",
    correo: "hugo.nuevo2@mail.com",
    contraseña: "PassArt10!",
    teléfono: "981100010",
    biografía: "Ilustrador en etapa de curaduría antes de publicar obras.",
    estáVerificado: false,
    fechaCreación: "2025-02-18",
    redesSociales: [],
    portafolio: { descripción: "Espacio reservado para futuras publicaciones." },
    totalResenas: 0,
    promedioCalificacion: null,
    ultimasResenas: []
  }
]);


// ============================================================
// 2. C_Empresa
// ============================================================
db.C_Empresa.insertMany([
  { _id: "E11", razónSocial: "Cervecería Artesanal Andes S.A.C.", ruc: "20601100011",
    representante: { nombre: "Carlos", apellido: "Espinoza" },
    correo: "contacto@andesbrew.pe", contraseña: "EmpClave1!", teléfono: "992200011", fechaCreación: "2025-01-11" },
  { _id: "E12", razónSocial: "Urban Games Studio E.I.R.L.", ruc: "20601100012",
    representante: { nombre: "Andrea", apellido: "Morales" },
    correo: "hola@urbangames.io", contraseña: "EmpClave2!", teléfono: "992200012", fechaCreación: "2025-01-14" },
  { _id: "E13", razónSocial: "Kawsay Foods S.A.", ruc: "20601100013",
    representante: { nombre: "Jorge", apellido: "Huamán" },
    correo: "marcas@kawsayfoods.com", contraseña: "EmpClave3!", teléfono: "992200013", fechaCreación: "2025-01-19" },
  { _id: "E14", razónSocial: "Editorial Sur Libros S.A.C.", ruc: "20601100014",
    representante: { nombre: "Patricia", apellido: "Ríos" },
    correo: "editorial@surlibros.pe", contraseña: "EmpClave4!", teléfono: "992200014", fechaCreación: "2025-01-25" },
  { _id: "E15", razónSocial: "NovaTech Soluciones S.A.C.", ruc: "20601100015",
    representante: { nombre: "Daniel", apellido: "Chávez" },
    correo: "creativos@novatech.pe", contraseña: "EmpClave5!", teléfono: "992200015", fechaCreación: "2025-02-02" },
  { _id: "E16", razónSocial: "Solaris Media Group S.A.", ruc: "20601100016",
    representante: { nombre: "Paola", apellido: "Núñez" },
    correo: "info@solarisstudio.com", contraseña: "EmpClave6!", teléfono: "992200016", fechaCreación: "2025-02-06" },
  { _id: "E17", razónSocial: "Moda Perú Textil S.A.C.", ruc: "20601100017",
    representante: { nombre: "Ricardo", apellido: "Silva" },
    correo: "compras@modaperu.pe", contraseña: "EmpClave7!", teléfono: "992200017", fechaCreación: "2025-02-11" },
  { _id: "E18", razónSocial: "EcoEnvases Sostenibles E.I.R.L.", ruc: "20601100018",
    representante: { nombre: "Claudia", apellido: "Mendoza" },
    correo: "equipo@ecoenvases.pe", contraseña: "EmpClave8!", teléfono: "992200018", fechaCreación: "2025-02-15" },
  { _id: "E19", razónSocial: "Ritmo Indie Producciones S.A.C.", ruc: "20601100019",
    representante: { nombre: "Miguel", apellido: "Flores" },
    correo: "hola@ritmoindie.fm", contraseña: "EmpClave9!", teléfono: "992200019", fechaCreación: "2025-02-19" },
  { _id: "E20", razónSocial: "Nexo Robotics Perú S.A.C.", ruc: "20601100020",
    representante: { nombre: "Valeria", apellido: "Cárdenas" },
    correo: "admin@nexorobotics.ai", contraseña: "EmpClave0!", teléfono: "992200020", fechaCreación: "2025-02-22" }
]);


// ============================================================
// 3. C_Obra
// Se incluyen las 12 obras licenciadas más 3 de ejemplo (O05 y O15 no licenciables,
// O11 licenciable sin licenciar). Las demás obras siguen exactamente la misma estructura.
// paletaColores es un arreglo de colores. precioBase es null si no es licenciable.
// ============================================================
db.C_Obra.insertMany([
  { _id: "O01", idArtista: "A01", nombreObra: "Cantuta del Alba",
    descripción: "Ilustración botánica de cantuta en flor.",
    tipoTécnica: "Ilustración Digital", estilo: "Botánico", paletaColores: ["Rojo", "Naranja", "Verde"],
    urlImagen: "https://cdn.trazomatch.pe/obras/01_cantuta.png",
    esLicenciable: true, precioBase: 450.00, fechaCreación: "2025-01-22" },
  { _id: "O04", idArtista: "A01", nombreObra: "Hojas de Quinua",
    descripción: "Patrón editorial inspirado en granos andinos.",
    tipoTécnica: "Vector", estilo: "Minimalista", paletaColores: ["Ocre", "Beige", "Marrón"],
    urlImagen: "https://cdn.trazomatch.pe/obras/04_quinua.png",
    esLicenciable: true, precioBase: 320.00, fechaCreación: "2025-01-25" },
  { _id: "O05", idArtista: "A01", nombreObra: "Lámina de Semillas",
    descripción: "Catálogo visual de semillas nativas.",
    tipoTécnica: "Tinta China", estilo: "Científico", paletaColores: ["Negro", "Crema"],
    urlImagen: "https://cdn.trazomatch.pe/obras/05_semillas.png",
    esLicenciable: false, precioBase: null, fechaCreación: "2025-01-26" },
  { _id: "O07", idArtista: "A01", nombreObra: "Rama de Eucalipto",
    descripción: "Composición vertical para empaque natural.",
    tipoTécnica: "Acuarela", estilo: "Orgánico", paletaColores: ["Verde Azulado", "Blanco"],
    urlImagen: "https://cdn.trazomatch.pe/obras/07_eucalipto.png",
    esLicenciable: true, precioBase: 360.00, fechaCreación: "2025-01-28" },
  { _id: "O08", idArtista: "A01", nombreObra: "Flor de Papa Nativa",
    descripción: "Estudio cromático de flores de papa.",
    tipoTécnica: "Ilustración Digital", estilo: "Botánico", paletaColores: ["Violeta", "Amarillo", "Verde"],
    urlImagen: "https://cdn.trazomatch.pe/obras/08_papa.png",
    esLicenciable: true, precioBase: 390.00, fechaCreación: "2025-01-29" },
  { _id: "O10", idArtista: "A01", nombreObra: "Bosque de Quenuales",
    descripción: "Paisaje arbóreo de gran altitud.",
    tipoTécnica: "Ilustración Digital", estilo: "Editorial", paletaColores: ["Marrón", "Verde", "Azul"],
    urlImagen: "https://cdn.trazomatch.pe/obras/10_quennual.png",
    esLicenciable: true, precioBase: 550.00, fechaCreación: "2025-02-01" },
  { _id: "O11", idArtista: "A02", nombreObra: "Lluvia en Barranco",
    descripción: "Reflejos de faroles sobre asfalto mojado.",
    tipoTécnica: "Óleo sobre Lienzo", estilo: "Impresionista", paletaColores: ["Azul Marino", "Ámbar"],
    urlImagen: "https://cdn.trazomatch.pe/obras/11_barranco.png",
    esLicenciable: true, precioBase: 850.00, fechaCreación: "2025-01-20" },
  { _id: "O15", idArtista: "A02", nombreObra: "Puente Antiguo",
    descripción: "Arcos de piedra bajo cielo nublado.",
    tipoTécnica: "Óleo sobre Lienzo", estilo: "Clásico", paletaColores: ["Ocre", "Gris", "Azul"],
    urlImagen: "https://cdn.trazomatch.pe/obras/15_puente.png",
    esLicenciable: false, precioBase: null, fechaCreación: "2025-01-28" },
  { _id: "O21", idArtista: "A03", nombreObra: "Ciudad Orbital 09",
    descripción: "Estación espacial sobre planeta desértico.",
    tipoTécnica: "Arte Digital 3D", estilo: "Sci-Fi", paletaColores: ["Cian", "Naranja", "Negro"],
    urlImagen: "https://cdn.trazomatch.pe/obras/21_orbital.png",
    esLicenciable: true, precioBase: 950.00, fechaCreación: "2025-01-25" },
  { _id: "O22", idArtista: "A03", nombreObra: "Mercado Cibernético",
    descripción: "Puestos holográficos en callejón futuro.",
    tipoTécnica: "Ilustración Digital", estilo: "Cyberpunk", paletaColores: ["Neón Rosa", "Azul Eléctrico"],
    urlImagen: "https://cdn.trazomatch.pe/obras/22_ciber.png",
    esLicenciable: true, precioBase: 880.00, fechaCreación: "2025-01-27" },
  { _id: "O31", idArtista: "A04", nombreObra: "Tensión Geométrica I",
    descripción: "Intersección de planos y diagonales.",
    tipoTécnica: "Linograbado", estilo: "Geométrico", paletaColores: ["Negro", "Rojo Bermellón"],
    urlImagen: "https://cdn.trazomatch.pe/obras/31_tension1.png",
    esLicenciable: true, precioBase: 520.00, fechaCreación: "2025-01-26" },
  { _id: "O51", idArtista: "A06", nombreObra: "Afiche Festival Indie",
    descripción: "Cartel tipográfico y geométrico para festival.",
    tipoTécnica: "Vector", estilo: "Cartelismo", paletaColores: ["Amarillo", "Negro", "Magenta"],
    urlImagen: "https://cdn.trazomatch.pe/obras/51_festival.png",
    esLicenciable: true, precioBase: 480.00, fechaCreación: "2025-02-02" },
  { _id: "O61", idArtista: "A07", nombreObra: "Playa de Punta Hermosa",
    descripción: "Acuarela suave de olas llegando a la orilla.",
    tipoTécnica: "Acuarela", estilo: "Costero", paletaColores: ["Turquesa", "Arena", "Blanco"],
    urlImagen: "https://cdn.trazomatch.pe/obras/61_playa.png",
    esLicenciable: true, precioBase: 360.00, fechaCreación: "2025-02-06" },
  { _id: "O63", idArtista: "A07", nombreObra: "Barcas en Máncora",
    descripción: "Embarcaciones artesanales sobre agua clara.",
    tipoTécnica: "Acuarela", estilo: "Paisajismo", paletaColores: ["Azul Claro", "Coral"],
    urlImagen: "https://cdn.trazomatch.pe/obras/63_barcas.png",
    esLicenciable: true, precioBase: 390.00, fechaCreación: "2025-02-10" },
  { _id: "O71", idArtista: "A08", nombreObra: "Synthwave 1984",
    descripción: "Rejilla luminosa y horizonte retro.",
    tipoTécnica: "Ilustración Digital", estilo: "Retro-Futurista", paletaColores: ["Magenta", "Cian", "Negro"],
    urlImagen: "https://cdn.trazomatch.pe/obras/71_synth.png",
    esLicenciable: true, precioBase: 450.00, fechaCreación: "2025-02-11" }
]);


// ============================================================
// 4. C_Licencia
// Las obras que cubre cada licencia van embebidas (reemplaza T_DetalleLicencia).
// fechaVencimiento: null = licencia de tiempo indefinido.
// ============================================================
db.C_Licencia.insertMany([
  { _id: "L01", idEmpresa: "E11", razónSocial: "Cervecería Artesanal Andes S.A.C.",
    tipoLicencia: "Comercial - Empaques",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_001.pdf",
    fechaEmisión: "2025-03-01", fechaVencimiento: "2026-03-01",
    obras: [ { idObra: "O01", nombreObra: "Cantuta del Alba" },
             { idObra: "O07", nombreObra: "Rama de Eucalipto" } ] },
  { _id: "L02", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.",
    tipoLicencia: "Uso en Videojuego",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_002.pdf",
    fechaEmisión: "2025-03-05", fechaVencimiento: null,
    obras: [ { idObra: "O21", nombreObra: "Ciudad Orbital 09" },
             { idObra: "O22", nombreObra: "Mercado Cibernético" } ] },
  { _id: "L03", idEmpresa: "E13", razónSocial: "Kawsay Foods S.A.",
    tipoLicencia: "Campaña Digital",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_003.pdf",
    fechaEmisión: "2025-03-10", fechaVencimiento: "2025-09-10",
    obras: [ { idObra: "O04", nombreObra: "Hojas de Quinua" },
             { idObra: "O08", nombreObra: "Flor de Papa Nativa" } ] },
  { _id: "L04", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.",
    tipoLicencia: "Editorial - Portada",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_004.pdf",
    fechaEmisión: "2025-03-15", fechaVencimiento: null,
    obras: [ { idObra: "O10", nombreObra: "Bosque de Quenuales" } ] },
  { _id: "L05", idEmpresa: "E15", razónSocial: "NovaTech Soluciones S.A.C.",
    tipoLicencia: "Corporativa Interna",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_005.pdf",
    fechaEmisión: "2025-03-20", fechaVencimiento: "2026-03-20",
    obras: [ { idObra: "O31", nombreObra: "Tensión Geométrica I" } ] },
  { _id: "L06", idEmpresa: "E16", razónSocial: "Solaris Media Group S.A.",
    tipoLicencia: "Promocional - Eventos",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_006.pdf",
    fechaEmisión: "2025-03-25", fechaVencimiento: "2025-12-31",
    obras: [ { idObra: "O51", nombreObra: "Afiche Festival Indie" } ] },
  { _id: "L07", idEmpresa: "E17", razónSocial: "Moda Perú Textil S.A.C.",
    tipoLicencia: "Textil y Merchandising",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_007.pdf",
    fechaEmisión: "2025-04-01", fechaVencimiento: "2026-04-01",
    obras: [ { idObra: "O61", nombreObra: "Playa de Punta Hermosa" },
             { idObra: "O63", nombreObra: "Barcas en Máncora" } ] },
  { _id: "L08", idEmpresa: "E19", razónSocial: "Ritmo Indie Producciones S.A.C.",
    tipoLicencia: "Portada Musical",
    urlDocumentoLegal: "https://docs.trazomatch.pe/licencias/lic_008.pdf",
    fechaEmisión: "2025-04-05", fechaVencimiento: null,
    obras: [ { idObra: "O71", nombreObra: "Synthwave 1984" } ] }
]);


// ============================================================
// 5. C_Encargo
// Una sola colección de encargos, con referencias a la empresa y al artista.
// estadoEncargo: Aceptado, En proceso, En revisión, Terminado o Cancelado.
// ============================================================
db.C_Encargo.insertMany([
  { _id: "EN01", idEmpresa: "E11", razónSocial: "Cervecería Artesanal Andes S.A.C.",
    idArtista: "A01", nombreArtístico: "ValeTrazo",
    nombreEncargo: "Etiqueta Edición Andina",
    descripciónEncargo: "Ilustración botánica para lata de cerveza artesanal.",
    estadoEncargo: "Terminado" },
  { _id: "EN02", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.",
    idArtista: "A03", nombreArtístico: "CamilaChroma",
    nombreEncargo: "Arte Conceptual Nivel 4",
    descripciónEncargo: "Escenario futurista para misión principal del juego.",
    estadoEncargo: "En proceso" },
  { _id: "EN03", idEmpresa: "E13", razónSocial: "Kawsay Foods S.A.",
    idArtista: "A01", nombreArtístico: "ValeTrazo",
    nombreEncargo: "Serie de Granos Ancestrales",
    descripciónEncargo: "Cuatro piezas ilustrativas para línea orgánica.",
    estadoEncargo: "Terminado" },
  { _id: "EN04", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.",
    idArtista: "A05", nombreArtístico: "LucíaBoceto",
    nombreEncargo: "Ilustraciones Cuento Bosque",
    descripciónEncargo: "Seis escenas infantiles para colección escolar.",
    estadoEncargo: "En revisión" },
  { _id: "EN05", idEmpresa: "E15", razónSocial: "NovaTech Soluciones S.A.C.",
    idArtista: "A04", nombreArtístico: "DiegoPincel",
    nombreEncargo: "Mural Oficina Central",
    descripciónEncargo: "Diseño geométrico para sala de innovación.",
    estadoEncargo: "Aceptado" },
  { _id: "EN06", idEmpresa: "E16", razónSocial: "Solaris Media Group S.A.",
    idArtista: "A06", nombreArtístico: "TomásVector",
    nombreEncargo: "Afiche Aniversario Media",
    descripciónEncargo: "Cartel promocional para evento anual.",
    estadoEncargo: "Terminado" },
  { _id: "EN07", idEmpresa: "E17", razónSocial: "Moda Perú Textil S.A.C.",
    idArtista: "A07", nombreArtístico: "SofíaAcuarela",
    nombreEncargo: "Colección Verano Costero",
    descripciónEncargo: "Acuarelas para estampados de temporada.",
    estadoEncargo: "En proceso" },
  { _id: "EN08", idEmpresa: "E18", razónSocial: "EcoEnvases Sostenibles E.I.R.L.",
    idArtista: "A02", nombreArtístico: "MateoLienzo",
    nombreEncargo: "Cuadro Institucional",
    descripciónEncargo: "Pintura urbana para recepción corporativa.",
    estadoEncargo: "Terminado" },
  { _id: "EN09", idEmpresa: "E19", razónSocial: "Ritmo Indie Producciones S.A.C.",
    idArtista: "A08", nombreArtístico: "BrunoGráfica",
    nombreEncargo: "Identidad Visual Álbum",
    descripciónEncargo: "Arte de portada y contraportada para EP indie.",
    estadoEncargo: "En revisión" },
  { _id: "EN10", idEmpresa: "E20", razónSocial: "Nexo Robotics Perú S.A.C.",
    idArtista: "A03", nombreArtístico: "CamilaChroma",
    nombreEncargo: "Ilustración Robótica",
    descripciónEncargo: "Concept art de brazo robótico para presentación.",
    estadoEncargo: "Cancelado" }
]);


// ============================================================
// 6. C_Pago
// Un pago es de una licencia O de un encargo: el otro campo queda en null.
// estadoPago: Completado, Pendiente o Rechazado.
// ============================================================
db.C_Pago.insertMany([
  { _id: "P01", idEmpresa: "E11", idLicencia: "L01", idEncargo: null, monto: 810.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-03-01" },
  { _id: "P02", idEmpresa: "E12", idLicencia: "L02", idEncargo: null, monto: 1830.00,
    métodoPago: "Tarjeta de Crédito", estadoPago: "Completado", fechaPago: "2025-03-05" },
  { _id: "P03", idEmpresa: "E13", idLicencia: "L03", idEncargo: null, monto: 710.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-03-10" },
  { _id: "P04", idEmpresa: "E14", idLicencia: "L04", idEncargo: null, monto: 550.00,
    métodoPago: "Tarjeta Corporativa", estadoPago: "Completado", fechaPago: "2025-03-15" },
  { _id: "P05", idEmpresa: "E11", idLicencia: null, idEncargo: "EN01", monto: 600.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-03-18" },
  { _id: "P06", idEmpresa: "E12", idLicencia: null, idEncargo: "EN02", monto: 500.00,
    métodoPago: "Tarjeta de Crédito", estadoPago: "Pendiente", fechaPago: "2025-03-22" },
  { _id: "P07", idEmpresa: "E15", idLicencia: "L05", idEncargo: null, monto: 520.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-03-20" },
  { _id: "P08", idEmpresa: "E16", idLicencia: "L06", idEncargo: null, monto: 480.00,
    métodoPago: "Yape / Plin Empresa", estadoPago: "Pendiente", fechaPago: "2025-03-25" },
  { _id: "P09", idEmpresa: "E13", idLicencia: null, idEncargo: "EN03", monto: 900.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-03-28" },
  { _id: "P10", idEmpresa: "E17", idLicencia: "L07", idEncargo: null, monto: 750.00,
    métodoPago: "Tarjeta de Crédito", estadoPago: "Completado", fechaPago: "2025-04-01" },
  { _id: "P11", idEmpresa: "E16", idLicencia: null, idEncargo: "EN06", monto: 520.00,
    métodoPago: "Transferencia Bancaria", estadoPago: "Completado", fechaPago: "2025-04-03" },
  { _id: "P12", idEmpresa: "E19", idLicencia: "L08", idEncargo: null, monto: 450.00,
    métodoPago: "Tarjeta de Débito", estadoPago: "Rechazado", fechaPago: "2025-04-05" }
]);


// ============================================================
// 7. C_Resena
// Guarda TODAS las reseñas. La empresa califica (1 a 5) y deja su comentario.
// R01 a R08 vienen de tus datos. R09 y R10 son de ejemplo para que el artista A01
// tenga más de 3 reseñas y se vea el subset (puedes borrarlas si no las necesitas).
// ============================================================
db.C_Resena.insertMany([
  { _id: "R01", idArtista: "A01", idEmpresa: "E11", razónSocial: "Cervecería Artesanal Andes S.A.C.",
    calificación: 5, comentario: "Excelente nivel de detalle y entrega puntual en el encargo.", fechaResena: "2025-03-20" },
  { _id: "R02", idArtista: "A01", idEmpresa: "E13", razónSocial: "Kawsay Foods S.A.",
    calificación: 5, comentario: "Las ilustraciones botánicas elevaron mucho la presentación del producto.", fechaResena: "2025-03-30" },
  { _id: "R03", idArtista: "A03", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.",
    calificación: 4, comentario: "Muy buen arte conceptual, comunicación clara durante el avance.", fechaResena: "2025-03-26" },
  { _id: "R04", idArtista: "A05", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.",
    calificación: 4, comentario: "Personajes muy expresivos, solo faltaron pequeños ajustes de color.", fechaResena: "2025-04-02" },
  { _id: "R05", idArtista: "A04", idEmpresa: "E15", razónSocial: "NovaTech Soluciones S.A.C.",
    calificación: 5, comentario: "Propuesta geométrica sólida y bien adaptada al espacio.", fechaResena: "2025-03-24" },
  { _id: "R06", idArtista: "A06", idEmpresa: "E16", razónSocial: "Solaris Media Group S.A.",
    calificación: 5, comentario: "Entrega rápida y diseño gráfico impecable para el evento.", fechaResena: "2025-04-04" },
  { _id: "R07", idArtista: "A02", idEmpresa: "E18", razónSocial: "EcoEnvases Sostenibles E.I.R.L.",
    calificación: 5, comentario: "La pintura al óleo transmite exactamente la atmósfera buscada.", fechaResena: "2025-04-06" },
  { _id: "R08", idArtista: "A08", idEmpresa: "E19", razónSocial: "Ritmo Indie Producciones S.A.C.",
    calificación: 3, comentario: "Buen estilo retro, aunque los tiempos de revisión se extendieron.", fechaResena: "2025-04-07" },
  { _id: "R09", idArtista: "A01", idEmpresa: "E14", razónSocial: "Editorial Sur Libros S.A.C.",
    calificación: 4, comentario: "Muy buena calidad y buena comunicación.", fechaResena: "2025-04-10" },
  { _id: "R10", idArtista: "A01", idEmpresa: "E12", razónSocial: "Urban Games Studio E.I.R.L.",
    calificación: 4, comentario: "Buena comunicación y entrega a tiempo.", fechaResena: "2025-04-15" }
]);
