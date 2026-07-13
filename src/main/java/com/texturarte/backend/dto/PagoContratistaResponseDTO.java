// 🔹 Response DTO — PagoContratistaResponseDTO.java
package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class PagoContratistaResponseDTO {

    private Long idPago;
    private String contratistaNombre;
    private String periodo;
    private Double totalProduccion;
    private Double totalDescuentos;
    private Double totalAPagar;
}
