package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class PagoFacturaResponseDTO {

    private Long idPagoFactura;
    private Long facturaId;
    private Date fecha;
    private Double montoPagado;
    private Double saldoRestante;
}
