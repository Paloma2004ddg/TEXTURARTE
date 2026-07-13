// 4️⃣ Mapper — PagoContratistaMapper.java
package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.PagoContratistaResponseDTO;
import com.texturarte.backend.model.PagoContratista;

public class PagoContratistaMapper {

    public static PagoContratistaResponseDTO toDTO(PagoContratista pago) {

        PagoContratistaResponseDTO dto = new PagoContratistaResponseDTO();

        dto.setIdPago(pago.getIdPago());
        dto.setPeriodo(pago.getPeriodo());
        dto.setTotalProduccion(pago.getTotalProduccion());
        dto.setTotalDescuentos(pago.getTotalDescuentos());
        dto.setTotalAPagar(pago.getTotalAPagar());

        dto.setContratistaNombre(
                pago.getContratista() != null ? pago.getContratista().getNombre() : null
        );

        return dto;
    }
}
