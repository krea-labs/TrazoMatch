/* ===== CREACIÓN DE ÍNDICES (EQUIVALENTES A NON-CLUSTERED INDEXES)===== */

/* 1. T_Portafolio: acelera JOINs desde T_Artista y T_Obra */
CREATE INDEX idx_portafolio_artista
    ON T_Portafolio (idArtista);

/* 2. T_Obra: acelera filtros por portafolio, estilo y precio */
CREATE INDEX idx_obra_estilo_precio
    ON T_Obra (idPortafolio, estilo, precioBase);

/* 3. T_Artista: acelera filtros por verificación y búsquedas por nombre artístico */
CREATE INDEX idx_artista_verificado_nombre
    ON T_Artista (estáVerificado, nombreArtístico);

/* 4. T_Licencia: acelera filtros por rango de fecha de vencimiento y joins con empresa */
CREATE INDEX idx_licencia_vencimiento_empresa
    ON T_Licencia (fechaVencimiento, idEmpresa);

/* 5. T_Encargo: acelera monitoreo por id de empresa y artista */
CREATE INDEX idx_encargo_empresa_artista
    ON T_Encargo (idEmpresa, idArtista);

/* 6. T_Pago: acelera búsquedas por encargo o licencia */
CREATE INDEX idx_pago_estado_metodo_monto
    ON T_Pago (idEncargo, idLicencia);

/* 7. T_Resena: acelera promedios por artista y ordenamientos por calificación */
CREATE INDEX idx_resena_artista_calificacion
    ON T_Resena (idArtista, calificación);