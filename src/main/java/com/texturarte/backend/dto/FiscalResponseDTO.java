package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class FiscalResponseDTO {

    private Long idFiscal;
    private String nombre;
    private String cargo;
    private String telefono;
    private String estado;
}
