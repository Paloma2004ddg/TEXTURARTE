package com.texturarte.backend.dto;

import lombok.*;

@Getter @Setter
public class EtapaPinturaRequest {
    private Long obra_id;
    private String nombre_etapa;
    private Integer orden;
}
