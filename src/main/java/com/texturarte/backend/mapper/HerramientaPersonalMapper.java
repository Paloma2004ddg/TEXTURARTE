package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.HerramientaPersonalResponseDTO;
import com.texturarte.backend.model.HerramientaPersonal;

public class HerramientaPersonalMapper {

    public static HerramientaPersonalResponseDTO toDTO(HerramientaPersonal h) {

        HerramientaPersonalResponseDTO dto = new HerramientaPersonalResponseDTO();

        dto.setIdHerramientaPersonal(h.getIdHerramientaPersonal());
        dto.setDescripcion(h.getDescripcion());
        dto.setFecha(h.getFecha());
        dto.setMonto(h.getMonto());

        dto.setContratistaNombre(
                h.getContratista() != null ? h.getContratista().getNombre() : null
        );

        return dto;
    }
}
