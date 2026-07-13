package com.texturarte.backend.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class UsoMaterialResponseDTO {
    private Long idUsoMaterial;
    private Long obraId;
    private String obraNombre;
    private Long materialId;
    private String materialNombre;
    private BigDecimal cantidadUsada;
    private LocalDate fecha;
}
