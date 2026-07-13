package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class FacturaRequestDTO {

    private Long obraId;
    private Date fecha;
    private Double montoTotal;
    private String estado;
    private String numeroFactura;
    private String observacion;
}
