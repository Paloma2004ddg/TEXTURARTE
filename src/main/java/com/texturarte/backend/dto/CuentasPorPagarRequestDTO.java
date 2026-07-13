package com.texturarte.backend.dto;

import lombok.Data;

import java.util.Date;

@Data
public class CuentasPorPagarRequestDTO {

    private Long proveedorId;
    private Date fechaCreacion;
    private Double montoTotal;
    private String estado;
}