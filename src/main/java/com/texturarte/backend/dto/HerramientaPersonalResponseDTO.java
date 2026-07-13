package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class HerramientaPersonalResponseDTO {

    private Long idHerramientaPersonal;
    private String contratistaNombre;
    private String descripcion;
    private LocalDate fecha;
    private Double monto;
}
