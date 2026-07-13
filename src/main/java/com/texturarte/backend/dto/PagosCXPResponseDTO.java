package com.texturarte.backend.dto;

import lombok.Data;

import java.util.Date;

@Data
public class PagosCXPResponseDTO {

    private Long idPagoCxp;
    private Long cxpId;
    private Date fecha;
    private Double monto;
}