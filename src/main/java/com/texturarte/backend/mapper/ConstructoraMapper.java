package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.ConstructoraRequestDTO;
import com.texturarte.backend.dto.ConstructoraResponseDTO;
import com.texturarte.backend.model.Constructora;
import org.springframework.stereotype.Component;

@Component
public class ConstructoraMapper {

    public ConstructoraResponseDTO toDTO(Constructora c) {
        ConstructoraResponseDTO dto = new ConstructoraResponseDTO();
        dto.setId(c.getId());
        dto.setNombre(c.getNombre());
        dto.setRuc(c.getRuc());
        dto.setDireccion(c.getDireccion());
        dto.setContacto(c.getContacto());
        return dto;
    }

    public Constructora toEntity(ConstructoraRequestDTO dto) {
        Constructora c = new Constructora();
        c.setNombre(dto.getNombre());
        c.setRuc(dto.getRuc());
        c.setDireccion(dto.getDireccion());
        c.setContacto(dto.getContacto());
        return c;
    }

    public void updateEntity(Constructora c, ConstructoraRequestDTO dto) {
        c.setNombre(dto.getNombre());
        c.setRuc(dto.getRuc());
        c.setDireccion(dto.getDireccion());
        c.setContacto(dto.getContacto());
    }
}
