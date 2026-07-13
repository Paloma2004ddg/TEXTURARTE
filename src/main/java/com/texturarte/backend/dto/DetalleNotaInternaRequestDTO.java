package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class DetalleNotaInternaRequestDTO {

    private Long notaId;
    private Long materialId;
    private Long herramientaId;
    private Long herramientaPersonalId;
    private Double cantidad;
}
