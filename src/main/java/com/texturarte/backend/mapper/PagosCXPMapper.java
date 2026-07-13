package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.PagosCXPResponseDTO;
import com.texturarte.backend.model.PagosCXP;

public class PagosCXPMapper {

    public static PagosCXPResponseDTO toDTO(PagosCXP pago) {

        PagosCXPResponseDTO dto = new PagosCXPResponseDTO();
        dto.setIdPagoCxp(pago.getIdPagoCxp());
        dto.setCxpId(pago.getCxp() != null ? pago.getCxp().getIdCxp() : null);
        dto.setFecha(pago.getFecha());
        dto.setMonto(pago.getMonto());

        return dto;
    }
}