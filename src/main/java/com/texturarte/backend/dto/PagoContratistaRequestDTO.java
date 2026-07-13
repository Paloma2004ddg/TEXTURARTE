// 3️⃣ DTOs
// 🔹 Request DTO — PagoContratistaRequestDTO.java
package com.texturarte.backend.dto;

import lombok.Data;

@Data
public class PagoContratistaRequestDTO {

    private Long contratistaId;
    private String periodo;
    private Double totalProduccion;
    private Double totalDescuentos;
    private Double totalAPagar;
}
