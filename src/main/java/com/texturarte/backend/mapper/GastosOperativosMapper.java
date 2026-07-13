package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.GastosOperativosResponseDTO;
import com.texturarte.backend.model.GastosOperativos;

public class GastosOperativosMapper {

    public static GastosOperativosResponseDTO toDTO(GastosOperativos g) {
        GastosOperativosResponseDTO dto = new GastosOperativosResponseDTO();
        dto.setIdGastoOperativo(g.getIdGastoOperativo());
        dto.setCategoria(g.getCategoria());
        dto.setDescripcion(g.getDescripcion());
        dto.setFecha(g.getFecha());
        dto.setMonto(g.getMonto());

        if (g.getObra() != null) {
            dto.setObraId(g.getObra().getIdObra());
            dto.setObraNombre(g.getObra().getNombre());
        }

        if (g.getProveedor() != null) {
            dto.setProveedorId(g.getProveedor().getIdProveedor());
            dto.setProveedorNombre(g.getProveedor().getNombre());
        }

        return dto;
    }
}