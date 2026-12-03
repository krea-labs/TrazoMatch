/* ===== CREACIÓN DE ÍNDICES (EQUIVALENTES A NON-CLUSTERED INDEXES)===== */

/* 1. T_Portafolio: acelera JOINs desde T_Artista y T_Obra */
CREATE INDEX idx_portafolio_artista
    ON T_Portafolio (idArtista);

/* 2. T_Obra: acelera filtros por portafolio, licenciabilidad, precio, técnica y estilo */
CREATE INDEX idx_obra_portafolio_licenciable_precio
    ON T_Obra (idPortafolio, esLicenciable, precioBase, nombreObra);

CREATE INDEX idx_obra_tecnica_estilo_licenciable
    ON T_Obra (tipoTécnica, estilo, esLicenciable);

CREATE INDEX idx_obra_estilo
    ON T_Obra (estilo, precioBase);

/* 3. T_Artista: acelera filtros por verificación y búsquedas por nombre artístico */
CREATE INDEX idx_artista_verificado_nombre
    ON T_Artista (estáVerificado, nombreArtístico);

/* 4. T_Licencia: acelera filtros por rango de fecha de vencimiento y joins con empresa */
CREATE INDEX idx_licencia_vencimiento_empresa
    ON T_Licencia (fechaVencimiento, idEmpresa);

/* 5. T_Encargo: acelera monitoreo por estado y joins con empresa y artista */
CREATE INDEX idx_encargo_estado_empresa
    ON T_Encargo (estadoEncargo, idEmpresa, idArtista);

CREATE INDEX idx_encargo_artista
    ON T_Encargo (idArtista, idEncargo);

/* 6. T_Pago: acelera agregaciones por estado/método y búsquedas por encargo o licencia */
CREATE INDEX idx_pago_estado_metodo_monto
    ON T_Pago (estadoPago, métodoPago, monto);

CREATE INDEX idx_pago_encargo_estado_monto
    ON T_Pago (idEncargo, estadoPago, monto);

CREATE INDEX idx_pago_licencia_estado
    ON T_Pago (idLicencia, estadoPago);

/* 7. T_Resena: acelera promedios por artista y ordenamientos por calificación */
CREATE INDEX idx_resena_artista_calificacion
    ON T_Resena (idArtista, calificación);