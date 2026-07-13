package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.UsoMaterialResponseDTO;
import com.texturarte.backend.model.UsoMaterial;

public class UsoMaterialMapper {
    public static UsoMaterialResponseDTO toDTO(UsoMaterial u) {
        UsoMaterialResponseDTO dto = new UsoMaterialResponseDTO();
        dto.setIdUsoMaterial(u.getIdUsoMaterial());
        dto.setCantidadUsada(u.getCantidadUsada());
        dto.setFecha(u.getFecha());

        if (u.getObra() != null) {
            dto.setObraId(u.getObra().getIdObra());
            dto.setObraNombre(u.getObra().getNombre());
        }

        if (u.getMaterial() != null) {
            dto.setMaterialId(u.getMaterial().getIdMaterial());
            dto.setMaterialNombre(u.getMaterial().getNombre());
        }

        return dto;
    }
}
