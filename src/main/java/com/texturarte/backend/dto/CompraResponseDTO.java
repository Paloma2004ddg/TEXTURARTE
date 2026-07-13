package com.texturarte.backend.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class CompraResponseDTO {
    private Long idCompra;
    private Long proveedorId;
    private String proveedorNombre;
    private LocalDate fecha;
    private BigDecimal total;
    private List<DetalleCompraResponseDTO> detalles;
}
