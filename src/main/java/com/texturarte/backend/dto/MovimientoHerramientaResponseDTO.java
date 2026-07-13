package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class MovimientoHerramientaResponseDTO {

    private Long idMovHerramienta;
    private String herramientaNombre;
    private String obraNombre;
    private Long receptorId;
    private LocalDate fechaSalida;
    private LocalDate fechaRetorno;
}
