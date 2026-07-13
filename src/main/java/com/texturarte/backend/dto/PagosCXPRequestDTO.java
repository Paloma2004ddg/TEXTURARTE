package com.texturarte.backend.dto;

import lombok.Data;

import java.util.Date;

@Data
public class PagosCXPRequestDTO {

    private Long cxpId;
    private Date fecha;
    private Double monto;
}
