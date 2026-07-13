package com.texturarte.backend.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class DetalleCompraResponseDTO {

    private Long id;
    private Long materialId;
    private String materialNombre;
    private String unidadMedida;

    private BigDecimal cantidad;
    private BigDecimal precioUnitario;
    private BigDecimal subtotal;
}
