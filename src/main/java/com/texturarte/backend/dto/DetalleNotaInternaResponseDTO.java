package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class DetalleNotaInternaResponseDTO {

    private Long idDetalleNota;
    private Long notaId;
    private String materialNombre;
    private String herramientaNombre;
    private String herramientaPersonalNombre;
    private Double cantidad;
}
