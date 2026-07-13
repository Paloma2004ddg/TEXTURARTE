package com.texturarte.backend.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class UsoMaterialRequestDTO {
    private Long obraId;
    private Long materialId;
    private BigDecimal cantidadUsada;
    private LocalDate fecha;
}
