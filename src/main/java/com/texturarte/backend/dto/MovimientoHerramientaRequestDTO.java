package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class MovimientoHerramientaRequestDTO {

    private Long herramientaId;
    private Long obraId;
    private Long receptorId;
    private LocalDate fechaSalida;
    private LocalDate fechaRetorno;
}
