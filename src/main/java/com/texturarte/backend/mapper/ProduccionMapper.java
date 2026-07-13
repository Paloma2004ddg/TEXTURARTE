package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.ProduccionResponseDTO;
import com.texturarte.backend.model.Produccion;

public class ProduccionMapper {

    public static ProduccionResponseDTO toDTO(Produccion p) {

        ProduccionResponseDTO dto = new ProduccionResponseDTO();

        dto.setIdProduccion(p.getIdProduccion());
        dto.setFecha(p.getFecha());
        dto.setMetrosCuadrados(p.getMetrosCuadrados());
        dto.setTipoTrabajo(p.getTipoTrabajo());
        dto.setPorcentajeAvance(p.getPorcentajeAvance());
        dto.setCertificado(p.getCertificado());
        dto.setMontoCertificado(p.getMontoCertificado());

        dto.setObraNombre(
                p.getObra() != null ? p.getObra().getNombre() : null
        );

        return dto;
    }
}
