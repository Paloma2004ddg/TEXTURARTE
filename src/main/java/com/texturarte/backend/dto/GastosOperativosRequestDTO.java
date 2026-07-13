package com.texturarte.backend.dto;

import lombok.Data;
import java.util.Date;

@Data
public class GastosOperativosRequestDTO {
    private String categoria;
    private String descripcion;
    private Date fecha;
    private Double monto;
    private Long obraId;
    private Long proveedorId;
}
