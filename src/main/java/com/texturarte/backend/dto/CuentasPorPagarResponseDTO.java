package com.texturarte.backend.dto;

import lombok.Data;

import java.util.Date;
import java.util.List;

@Data
public class CuentasPorPagarResponseDTO {

    private Long idCxp;
    private String proveedorNombre;
    private Date fechaCreacion;
    private Double montoTotal;
    private String estado;
    private List<PagosCXPResponseDTO> pagos;
}
