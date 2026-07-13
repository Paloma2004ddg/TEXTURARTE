package com.texturarte.backend.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class DetalleCompraRequestDTO {

    private Long materialId;
    private BigDecimal cantidad;
    private BigDecimal precioUnitario;
}
