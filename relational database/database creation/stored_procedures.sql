/* ===== PROCEDIMIENTOS ALMACENADOS PARA GESTIÓN DE USUARIOS ===== */
/* REGISTRAR ARTISTA */
DELIMITER //

CREATE PROCEDURE sp_RegistrarArtista (
    IN p_correo VARCHAR(50),
    IN p_contrasena VARCHAR(20),
    IN p_telefono VARCHAR(15),
    IN p_fecha_creacion DATETIME,
    IN p_nombre VARCHAR(20),
    IN p_apellido VARCHAR(20),
    IN p_dni VARCHAR(8),
    IN p_nombre_artistico VARCHAR(30),
    IN p_biografia TEXT,
    IN p_verificado BOOLEAN,
    OUT p_id_artista INT
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    INSERT INTO T_Cuenta (correo, contrasena, tipoUsuario, fechaCreación, teléfono)
    VALUES (
        p_correo,
        p_contrasena,
        1,
        COALESCE(p_fecha_creacion, SYSDATE()),
        p_telefono
    );

    SET p_id_artista = LAST_INSERT_ID();

    INSERT INTO T_Artista (
        idArtista, nombreArtista, apellidoArtista, dni,
        nombreArtístico, biografía, estáVerificado
    )
    VALUES (
        p_id_artista, p_nombre, p_apellido, p_dni,
        p_nombre_artistico, p_biografia, COALESCE(p_verificado, FALSE)
    );

    COMMIT;
END //

DELIMITER ;

/* REGISTRAR EMPRESA */
DELIMITER //

CREATE PROCEDURE SP_RegistrarEmpresa (
    IN p_correo VARCHAR(50),
    IN p_contrasena VARCHAR(20),
    IN p_telefono VARCHAR(15),
    IN p_fecha_creacion DATETIME,
    IN p_razon_social VARCHAR(100),
    IN p_ruc VARCHAR(11),
    IN p_nombre_rep VARCHAR(20),
    IN p_apellido_rep VARCHAR(20),
    OUT p_id_empresa INT
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    INSERT INTO T_Cuenta (correo, contrasena, tipoUsuario, fechaCreación, teléfono)
    VALUES (
        p_correo,
        p_contrasena,
        2,
        COALESCE(p_fecha_creacion, SYSDATE()),
        p_telefono
    );

    SET p_id_empresa = LAST_INSERT_ID();

    INSERT INTO T_Empresa (
        idEmpresa, razónSocial, ruc, nombreRepresentante, apellidoRepresentante
    )
    VALUES (
        p_id_empresa, p_razon_social, p_ruc, p_nombre_rep, p_apellido_rep
    );

    COMMIT;
END //

DELIMITER ;