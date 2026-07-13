package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class ContratistaResponseDTO {
    private Long idContratista;
    private String nombre;
    private String cedula;
    private String telefono;
    private String ruc;
    private String especialidad;
    private Boolean activo;
}
