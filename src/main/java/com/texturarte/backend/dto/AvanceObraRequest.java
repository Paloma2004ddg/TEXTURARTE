package com.texturarte.backend.dto;
import lombok.*;


@Getter @Setter
public class AvanceObraRequest {
    private Long obra_id;
    private Long idFiscal;
    private Long etapa_id;
    private String piso_sector;
    private Double porcentaje_avance;
    private String fecha;
    private String foto; // URL de Cloudinary
}