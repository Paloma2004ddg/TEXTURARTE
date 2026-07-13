package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.MovimientoHerramientaResponseDTO;
import com.texturarte.backend.model.MovimientoHerramienta;

public class MovimientoHerramientaMapper {

    public static MovimientoHerramientaResponseDTO toDTO(MovimientoHerramienta m) {

        MovimientoHerramientaResponseDTO dto = new MovimientoHerramientaResponseDTO();

        dto.setIdMovHerramienta(m.getIdMovHerramienta());
        dto.setFechaSalida(m.getFechaSalida());
        dto.setFechaRetorno(m.getFechaRetorno());
        dto.setReceptorId(m.getReceptorId());

        dto.setHerramientaNombre(
                m.getHerramienta() != null ? m.getHerramienta().getNombre() : null
        );

        dto.setObraNombre(
                m.getObra() != null ? m.getObra().getNombre() : null
        );

        return dto;
    }
}
