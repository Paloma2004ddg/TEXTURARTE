package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class GastosOperativosResponseDTO {
    private Long idGastoOperativo;
    private String categoria;
    private String descripcion;
    private Date fecha;
    private Double monto;
    private Long obraId;
    private String obraNombre;
    private Long proveedorId;
    private String proveedorNombre;
}