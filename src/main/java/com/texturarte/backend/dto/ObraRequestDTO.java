package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class ObraRequestDTO {
    private String nombre;
    private String direccion;
    private String estado;
    private String fechaInicio;
    private String fechaFinEstimada;

    private Long constructoraId;
    private Long fiscalId;
    private Long contratistaId;
}
