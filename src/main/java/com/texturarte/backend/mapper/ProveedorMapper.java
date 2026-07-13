package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.ProveedorResponseDTO;
import com.texturarte.backend.model.Proveedor;

public class ProveedorMapper {

    public static ProveedorResponseDTO toDTO(Proveedor p) {
        ProveedorResponseDTO dto = new ProveedorResponseDTO();

        dto.setId(p.getIdProveedor());
        dto.setNombre(p.getNombre());
        dto.setRuc(p.getRuc());
        dto.setTelefono(p.getTelefono());

        return dto;
    }
}
