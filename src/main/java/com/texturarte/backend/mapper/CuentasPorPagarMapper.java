package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.CuentasPorPagarResponseDTO;
import com.texturarte.backend.model.CuentasPorPagar;

import java.util.stream.Collectors;

public class CuentasPorPagarMapper {

    public static CuentasPorPagarResponseDTO toDTO(CuentasPorPagar cxp) {

        CuentasPorPagarResponseDTO dto = new CuentasPorPagarResponseDTO();

        dto.setIdCxp(cxp.getIdCxp());
        dto.setFechaCreacion(cxp.getFechaCreacion());
        dto.setMontoTotal(cxp.getMontoTotal());
        dto.setEstado(cxp.getEstado());
        dto.setProveedorNombre(cxp.getProveedor() != null ? cxp.getProveedor().getNombre() : null);

        if(cxp.getPagos() != null){
            dto.setPagos(cxp.getPagos().stream().map(PagosCXPMapper::toDTO).collect(Collectors.toList()));
        }

        return dto;
    }
}