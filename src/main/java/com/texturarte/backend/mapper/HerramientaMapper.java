package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.HerramientaResponseDTO;
import com.texturarte.backend.model.Herramienta;

public class HerramientaMapper {

    public static HerramientaResponseDTO toDTO(Herramienta h) {
        HerramientaResponseDTO dto = new HerramientaResponseDTO();

        dto.setIdHerramienta(h.getIdHerramienta());
        dto.setNombre(h.getNombre());
        dto.setTipo(h.getTipo());
        dto.setEstado(h.getEstado());

        return dto;
    }
}

