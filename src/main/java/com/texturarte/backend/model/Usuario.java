package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario")
    private Long idUsuario;

    @Column(name = "nombre_usuario", nullable = false)
    private String nombreUsuario;

    @Column(name = "usuario_usuario", nullable = false, unique = true)
    private String usuarioUsuario;

    @Column(name = "clave_usuario", nullable = false)
    private String claveUsuario;

    @Column(name = "activo")
    private Boolean activo = true;
}
