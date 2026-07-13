package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class ObraResponseDTO {
    private Long idObra;
    private String nombre;
    private String direccion;
    private String estado;
    private String fechaInicio;
    private String fechaFinEstimada;

    private String constructoraNombre;
    private String fiscalNombre;
    private String contratistaNombre;
}
