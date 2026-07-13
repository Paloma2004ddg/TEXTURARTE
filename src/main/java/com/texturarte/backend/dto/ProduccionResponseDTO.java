package com.texturarte.backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class ProduccionResponseDTO {

    private Long idProduccion;
    private String obraNombre;
    private LocalDate fecha;
    private Double metrosCuadrados;
    private String tipoTrabajo;
    private Double porcentajeAvance;
    private Boolean certificado;
    private Double montoCertificado;
}
