package com.texturarte.backend.dto;

import lombok.*;


@Getter @Setter @Builder
public class AvanceObraResponse {
    private Long id_avance;
    private Long obra_id;
    private String obra_nombre;

    private Long idFiscal;
    private String fiscal_nombre;

    private Long etapa_id;
    private String etapa_nombre;

    private String piso_sector;
    private Double porcentaje_avance;
    private String fecha;
    private String foto;
}