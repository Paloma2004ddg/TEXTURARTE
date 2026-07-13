package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class MovimientosFinancierosRequestDTO {
    private Date fecha;
    private String tipo;
    private String categoria;
    private String descripcion;
    private Double monto;
    private Long obraId;
    private String fuente;
    private Long referenciaId;
}