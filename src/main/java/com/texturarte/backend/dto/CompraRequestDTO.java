package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class CompraRequestDTO {
    private Long proveedorId;
    private LocalDate fecha;
    private List<DetalleCompraRequestDTO> detalles;
}
