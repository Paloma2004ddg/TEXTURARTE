package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "herramientas")
public class Herramienta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idHerramienta;

    private String nombre;
    private String tipo;

    private String estado; // disponible, prestada, en_reparacion
}