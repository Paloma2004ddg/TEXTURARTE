package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.ObraResponseDTO;
import com.texturarte.backend.model.Obra;

public class ObraMapper {

    public static ObraResponseDTO toDTO(Obra o) {
        ObraResponseDTO dto = new ObraResponseDTO();

        dto.setIdObra(o.getIdObra());
        dto.setNombre(o.getNombre());
        dto.setDireccion(o.getDireccion());
        dto.setEstado(o.getEstado());
        dto.setFechaInicio(
                o.getFechaInicio() != null ? o.getFechaInicio().toString() : null
        );

        dto.setFechaFinEstimada(
                o.getFechaFinEstimada() != null ? o.getFechaFinEstimada().toString() : null
        );


        dto.setConstructoraNombre(
                o.getConstructora() != null ? o.getConstructora().getNombre() : null
        );

        dto.setFiscalNombre(
                o.getFiscal() != null ? o.getFiscal().getNombre() : null
        );

        dto.setContratistaNombre(
                o.getContratista() != null ? o.getContratista().getNombre() : null
        );

        return dto;
    }
}
