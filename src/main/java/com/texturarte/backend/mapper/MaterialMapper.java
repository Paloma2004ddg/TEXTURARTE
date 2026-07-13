package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.MaterialResponseDTO;
import com.texturarte.backend.model.Material;

public class MaterialMapper {
    public static MaterialResponseDTO toDTO(Material m) {
        MaterialResponseDTO dto = new MaterialResponseDTO();
        dto.setIdMaterial(m.getIdMaterial());
        dto.setNombre(m.getNombre());
        dto.setUnidadMedida(m.getUnidadMedida());
        return dto;
    }
}
