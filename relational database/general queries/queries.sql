USE TrazoMatch;

/* 01. Mostrar el nombre artístico del artista, el nombre de la obra y la paleta de colores 
de las obras que usen una paleta de colores que contenga rojo y azul. */

SELECT nombreArtístico, T_Obra.nombreObra, T_Obra.paletaColores FROM T_Artista
INNER JOIN T_Portafolio ON T_Artista.idArtista = T_Portafolio.idArtista
INNER JOIN T_Obra ON T_Portafolio.idPortafolio = T_Obra.idPortafolio
WHERE T_Obra.paletaColores LIKE '%rojo%' 
AND T_Obra.paletaColores LIKE '%azul%';

/* 02. Muestra Obras para licenciar filtrado por precio y nombres */
SELECT 
    T_Obra.idObra,
    T_Obra.nombreObra,
    T_Obra.tipoTécnica,
    T_Obra.paletaColores,
    T_Obra.precioBase,
    T_Artista.idArtista,
    T_Artista.nombreArtístico,
    T_Artista.estáVerificado
FROM T_Obra
INNER JOIN T_Portafolio ON T_Obra.idPortafolio = T_Portafolio.idPortafolio
INNER JOIN T_Artista ON T_Portafolio.idArtista = T_Artista.idArtista
WHERE T_Obra.esLicenciable = TRUE
AND T_Obra.precioBase <= 1000.00
AND T_Obra.paletaColores LIKE '%azul%'
ORDER BY T_Obra.precioBase ASC, T_Obra.nombreObra ASC;

/* 03. Mostrar Artistas Verificados, con Obras y sus promedios de Calificacion */
SELECT
    T_Artista.idArtista,
    T_Artista.nombreArtístico,
    T_Artista.estáVerificado,
    COUNT(DISTINCT T_Obra.idObra) AS TotalObras,
    COUNT(DISTINCT T_Resena.idEmpresa) AS TotalResenas,
    ROUND(AVG(T_Resena.calificación), 2) AS PromedioCalificacion
FROM T_Artista
INNER JOIN T_Portafolio ON T_Artista.idArtista = T_Portafolio.idArtista
INNER JOIN T_Obra ON T_Portafolio.idPortafolio = T_Obra.idPortafolio
LEFT JOIN T_Resena ON T_Artista.idArtista = T_Resena.idArtista
WHERE T_Artista.estáVerificado = TRUE
GROUP BY
    T_Artista.idArtista,
    T_Artista.nombreArtístico,
    T_Artista.estáVerificado
HAVING COUNT(DISTINCT T_Obra.idObra) > 0
ORDER BY PromedioCalificacion DESC, TotalResenas DESC;

/* 04. (especificar consulta)  */
SELECT
    'Encargo' AS tipoOperación,
    T_Encargo.idEncargo AS idOperación,
    T_Empresa.razónSocial AS empresa,
    CONCAT(T_Encargo.nombreEncargo, ' (', T_Encargo.estadoEncargo, ')') AS detalleOperación,
    T_Artista.nombreArtístico AS obrasAsociadas,
    T_Pago.fechaPago AS fechaEmisión,
    NULL AS fechaVencimiento,
    T_Pago.monto,
    T_Pago.métodoPago,
    T_Pago.estadoPago
FROM T_Encargo
INNER JOIN T_Empresa ON T_Encargo.idEmpresa = T_Empresa.idEmpresa
INNER JOIN T_Artista ON T_Encargo.idArtista = T_Artista.idArtista
LEFT JOIN T_Pago ON T_Encargo.idEncargo = T_Pago.idEncargo
ORDER BY fechaEmisión DESC; 

/* 05. Estilos más llamativos en la plataforma
   Sirve al artista para saber qué estilos son más demandados en las empresas. */

SELECT
    T_Obra.estilo,
    COUNT(*) AS VecesLicenciado,
    SUM(T_Obra.precioBase) AS TotalGenerado
FROM T_Obra
INNER JOIN T_DetalleLicencia ON T_Obra.idObra = T_DetalleLicencia.idObra
GROUP BY T_Obra.estilo
ORDER BY VecesLicenciado DESC;

/* 06. Empresas que licenciaron obras de un artista y aún no le dejaron reseña
   Sirve al artista para saber a quién pedirle una reseña. */
SELECT DISTINCT
    T_Artista.nombreArtístico,
    T_Empresa.razónSocial
FROM T_Licencia
INNER JOIN T_Empresa ON T_Licencia.idEmpresa = T_Empresa.idEmpresa
INNER JOIN T_DetalleLicencia ON T_Licencia.idLicencia = T_DetalleLicencia.idLicencia
INNER JOIN T_Obra ON T_DetalleLicencia.idObra = T_Obra.idObra
INNER JOIN T_Portafolio ON T_Obra.idPortafolio = T_Portafolio.idPortafolio
INNER JOIN T_Artista ON T_Portafolio.idArtista = T_Artista.idArtista
LEFT JOIN T_Resena ON T_Resena.idEmpresa = T_Licencia.idEmpresa
AND T_Resena.idArtista = T_Artista.idArtista
WHERE T_Resena.idEmpresa IS NULL;

/* 07. Precio promedio, mínimo y máximo por técnica
   Sirve al artista para fijar un precio justo para sus obras. */
SELECT
    T_Obra.tipoTécnica,
    COUNT(*) AS CantidadObras,
    ROUND(AVG(T_Obra.precioBase), 2) AS PrecioPromedio,
    MIN(T_Obra.precioBase) AS PrecioMinimo,
    MAX(T_Obra.precioBase) AS PrecioMaximo
FROM T_Obra
WHERE T_Obra.esLicenciable = TRUE
GROUP BY T_Obra.tipoTécnica
ORDER BY PrecioPromedio DESC;

/* 08. Cantidad de obras licenciables y no licenciables por artista */
SELECT T_Artista.nombreArtístico, T_Obra.esLicenciable, COUNT(*) AS cantidadObras
FROM T_Artista
INNER JOIN T_Portafolio ON T_Artista.idArtista = T_Portafolio.idArtista
INNER JOIN T_Obra ON T_Portafolio.idPortafolio = T_Obra.idPortafolio
GROUP BY T_Artista.nombreArtístico, T_Obra.esLicenciable
ORDER BY T_Artista.nombreArtístico;

/* 09. Búsqueda avanzada: obras licenciables por técnica, estilo y paleta de colores.
      Con tus datos devuelve "Cantuta del Alba" (Ilustración Digital, Botánico, con Rojo). */
SELECT T_Obra.nombreObra, T_Obra.tipoTécnica, T_Obra.estilo, T_Obra.paletaColores,
       T_Obra.precioBase, T_Artista.nombreArtístico
FROM T_Obra
INNER JOIN T_Portafolio ON T_Obra.idPortafolio = T_Portafolio.idPortafolio
INNER JOIN T_Artista ON T_Portafolio.idArtista = T_Artista.idArtista
WHERE T_Obra.esLicenciable = TRUE
AND T_Obra.tipoTécnica = 'Ilustración Digital'
AND T_Obra.estilo = 'Botánico'
AND T_Obra.paletaColores LIKE '%Rojo%';

/* 10. Cantidad de pagos y monto total por método de pago y estado */
SELECT métodoPago, estadoPago, COUNT(*) AS cantidadPagos, SUM(monto) AS montoTotal
FROM T_Pago
GROUP BY métodoPago, estadoPago
ORDER BY montoTotal DESC;

/* 11. Licencias con vencimiento entre septiembre de 2025 y marzo de 2026 */
SELECT T_Empresa.razónSocial, T_Licencia.tipoLicencia, T_Licencia.fechaVencimiento
FROM T_Licencia
INNER JOIN T_Empresa ON T_Licencia.idEmpresa = T_Empresa.idEmpresa
WHERE T_Licencia.fechaVencimiento BETWEEN '2025-09-01' AND '2026-03-31'
ORDER BY T_Licencia.fechaVencimiento;



