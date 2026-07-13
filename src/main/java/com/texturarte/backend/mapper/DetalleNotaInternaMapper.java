package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.DetalleNotaInternaResponseDTO;
import com.texturarte.backend.model.DetalleNotaInterna;

public class DetalleNotaInternaMapper {

    public static DetalleNotaInternaResponseDTO toDTO(DetalleNotaInterna d) {
        DetalleNotaInternaResponseDTO dto = new DetalleNotaInternaResponseDTO();

        dto.setIdDetalleNota(d.getIdDetalleNota());
        dto.setCantidad(d.getCantidad());
        dto.setNotaId(d.getNota().getIdNota());

        dto.setMaterialNombre(
                d.getMaterial() != null ? d.getMaterial().getNombre() : null
        );

        dto.setHerramientaNombre(
                d.getHerramienta() != null ? d.getHerramienta().getNombre() : null
        );

        dto.setHerramientaPersonalNombre(
                d.getHerramientaPersonal() != null
                        ? d.getHerramientaPersonal().getContratista().getNombre()
                        : null
        );

        return dto;
    }
}
