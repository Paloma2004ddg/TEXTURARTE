package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class HerramientaPersonalRequestDTO {

    private Long contratistaId;
    private String descripcion;
    private LocalDate fecha;
    private Double monto;
}
