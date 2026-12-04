# ✏️ TrazoMatch - Diseño de Base de Datos 💻 

<img src="../../assets/logo.jpg" alt="Logo de TrazoMatch">

**TrazoMatch** es una plataforma que conecta a artistas con empresas interesadas en licenciar obras o solicitar encargos personalizados.

El proyecto incluye el diseño entidad-relación, los scripts de creación de tablas, datos de ejemplo y consultas SQL sobre la base de datos en MySQL y la base de datos en MongoDB.

Traducciones: [English](../../README.md) · **Español**

## 👥 Equipo

| Apellido | Nombre | Carrera | Perfil de Github |
| --- | --- | --- | --- |
| Gutierrez Quispe | Joaquín Armando | Ingenieria de Software | [Joaquin455](https://github.com/Joaquin455) |
| Kobashigawa Ugaz | --- | Ingenieria de Software | [AkumaHeart](https://github.com/AkumaHeart) |
| Leon Ojeda | Adrian Alejandro | Ciencias de la Computacion | [aleon30](https://github.com/aleon30) |
| Lopez Polo | Anghel Victoria Claudeth | Ingenieria de Sistemas de la informacion | [Anghel-vc](https://github.com/Anghel-vc) |
| Sedano Barreda | Luis Enrique | Ciencias de la Computacion | [Luis0411](https://github.com/Luis0411) |

## 📊 Modelo de datos

TrazoMatch utiliza una base de datos MySQL llamada `TrazoMatch`. La base distingue dos tipos de usuarios: **artistas** y **empresas**.

<img src="../../assets/erd_diagram.png" alt="Diagrama entidad-relación de TrazoMatch">

## ❗ Entidades principales

| Entidad | Descripción |
| --- | --- |
| `T_Cuenta` | Datos comunes de acceso: correo, contraseña, teléfono, fecha de creación y tipo de usuario (`1` artista o `2` empresa). |
| `T_Artista` | Información personal y artística. Comparte su identificador con `T_Cuenta`. |
| `T_Empresa` | Razón social, RUC y representante. Comparte su identificador con `T_Cuenta`. |
| `T_RedSocial` | Perfiles sociales asociados a un artista. |
| `T_Portafolio` | Portafolio perteneciente a un artista. |
| `T_Obra` | Obra dentro de un portafolio, con técnica, estilo, paleta, imagen, precio y condición de licencia. |
| `T_Licencia` | Licencia adquirida por una empresa, con vigencia y documento legal. |
| `T_DetalleLicencia` | Relación muchos a muchos entre licencias y obras. |
| `T_Encargo` | Solicitud realizada por una empresa a un artista y su estado de ejecución. |
| `T_Pago` | Pago asociado exclusivamente a una licencia o a un encargo. |
| `T_Reseña` | Calificación y comentario de una empresa hacia un artista. |

### Relaciones relevantes

- Cada `T_Artista` y `T_Empresa` está vinculado a una `T_Cuenta` mediante el mismo identificador.
- Un artista puede tener varias redes sociales y un portafolio.
- Un portafolio agrupa obras y una obra puede formar parte de varias licencias.
- Una licencia pertenece a una empresa y se relaciona con obras mediante `T_DetalleLicencia`.
- Un encargo involucra a una empresa y a un artista.
- Un pago corresponde a una licencia o a un encargo, nunca a ambos.
- Una empresa puede calificar a un artista una sola vez; la clave primaria compuesta es `(idEmpresa, idArtista)`.

## 🔧 Configuración

### Requisitos

- MySQL 8 o compatible
- Visual Studio Code, VS Codium u Otro IDE compatible con Lenguaje SQL que permita clonar repositorios.
- SQLTools VS Code Extension (Tambien funciona en VS Codium) by Matheus Teixeira u otra extension compatible con MySQL.
- MongoDB
- MongoDB for VS Code (Tambien funciona en VS Codium) u otra extension compatible con MongoDB
- Git 2.0 o mas reciente
- GitHub

- Opcional:
  - MySQL Workbench, MySQL Shell o cliente SQL
  - MongoDB Shell o MongoDB Compass.

> [!Important]
> Revisa [Collaboration.md](Collaboration-SPA.md) en la seccion de ```Herramientas y lenguajes``` donde encontraras los links para las herramientes, extenciones y el lenguajes para trabajar en el proyecto

### Crear e insertar la base de datos

Ejecute los scripts en el siguiente orden desde MySQL:

```sql
SOURCE "relational database/database creation/database_tables_creation.sql";
SOURCE "relational database/database creation/additional_constraints.sql";
SOURCE "relational database/data insertion/data_insertion.sql";
```

Orden de scripts en MongoDB:

```nosql
SOURCE "non-relational_database/database_creation/database_NoSQL_Create.js";
SOURCE "non-relational_database/data_insetion/data_NoSQL_insertion.js";
SOURCE "non-relational_database/general_queries/NoSQL_queries.js";
```

Las rutas deben ejecutarse desde la raíz del repositorio o reemplazarse por la ruta absoluta correspondiente.

> [!Important]
> Los datos de [data_insertion.sql](../../relational%20database/data%20insertion/data_insertion.sql) son datos de demostración.

## 📂 Estructura del repositorio

```text
krea-labs/TrazoMatch/
├── assets/
│   ├── logo.jpg
│   └── erd_diagram.png
├── non-relational_database/
│   ├── database_creation/
│   │   ├── database_NoSQL_Create_2.0.js
│   │   └── database_NoSQL_Create.js
│   ├── data insertion/
│   │   └── data_NoSQL_insertion.js
│   └── general queries/
│       └── NoSQL_queries.js
├── relational database/
│   ├── database creation/
│   │   ├── database_tables_creation.sql
│   │   ├── additional_constraints.sql
│   │   ├── drop_database_tables.sql
│   │   ├── indexes.sql
│   │   └── stored_procedures.sql
│   ├── data insertion/
│   │   └── data_insertion.sql
│   └── general queries/
│       └── queries.sql
├── Collaboration.md
├── Diagram.erd
├── Fix_Commit_Protocol.md
└── README.md
```

> [!CAUTION]
> El script [drop_database_tables.sql](../../relational%20database/database%20creation/drop_database_tables.sql) elimina tablas y la base de datos completa. No debe ejecutarse sin previo aviso y No debe ejecutarse cuando la base de datos tenga datos reales.

## 🖱️ Consulta de ejemplo

La consulta incluida busca obras cuya paleta contenga los colores **rojo** y **azul**, y muestra su artista y nombre:

```sql
SELECT nombreArtístico, T_Obra.nombreObra, T_Obra.paletaColores
FROM T_Artista
INNER JOIN T_Portafolio ON T_Artista.idArtista = T_Portafolio.idArtista
INNER JOIN T_Obra ON T_Portafolio.idPortafolio = T_Obra.idPortafolio
WHERE T_Obra.paletaColores LIKE '%rojo%'
  AND T_Obra.paletaColores LIKE '%azul%';
```

El script completo está disponible en [queries.sql](../../relational%20database/general%20queries/queries.sql).

## 🗃️ Recursos adicionales

- [Informe del proyecto](https://docs.google.com/document/d/1CwY6CU1f4eqbhTzVcTMwPEG143-DnSkrk0J3_-Iv_E4/edit?usp=sharing)
- [Presentación del proyecto](https://canva.link/kqo6kmhisfewy4x)
- [Diagrama editable](../../Diagram.erd)
- [Guía de colaboración](Collaboration-SPA.md)