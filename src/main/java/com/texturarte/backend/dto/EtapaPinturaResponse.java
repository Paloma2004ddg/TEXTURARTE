package com.texturarte.backend.dto;

import lombok.*;

@Getter @Setter @Builder
public class EtapaPinturaResponse {
    private Long id_etapa;
    private String nombre_etapa;
    private Integer orden;
    private Long obra_id;
    private String obra_nombre;
}