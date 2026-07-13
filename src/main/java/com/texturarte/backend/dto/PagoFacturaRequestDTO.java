package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class PagoFacturaRequestDTO {

    private Long facturaId;
    private Date fecha;
    private Double montoPagado;
    private Double saldoRestante;
}
