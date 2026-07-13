package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class HerramientaResponseDTO {
    private Long idHerramienta;
    private String nombre;
    private String tipo;
    private String estado;
}