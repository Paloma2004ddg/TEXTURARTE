package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class MovimientosFinancierosResponseDTO {
    private Long idMovimiento;
    private Date fecha;
    private String tipo;
    private String categoria;
    private String descripcion;
    private Double monto;
    private Long obraId;
    private String obraNombre;
    private String fuente;
    private Long referenciaId;
}
