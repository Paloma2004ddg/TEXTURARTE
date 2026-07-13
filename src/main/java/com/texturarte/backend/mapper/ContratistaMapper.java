package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.ContratistaRequestDTO;
import com.texturarte.backend.dto.ContratistaResponseDTO;
import com.texturarte.backend.model.Contratista;
import org.springframework.stereotype.Component;

@Component
public class ContratistaMapper {

    public Contratista toEntity(ContratistaRequestDTO dto) {
        Contratista c = new Contratista();
        c.setNombre(dto.getNombre());
        c.setCedula(dto.getCedula());
        c.setTelefono(dto.getTelefono());
        c.setRuc(dto.getRuc());
        c.setEspecialidad(dto.getEspecialidad());
        c.setActivo(dto.getActivo());
        return c;
    }

    public ContratistaResponseDTO toDTO(Contratista c) {
        ContratistaResponseDTO dto = new ContratistaResponseDTO();
        dto.setIdContratista(c.getIdContratista());
        dto.setNombre(c.getNombre());
        dto.setCedula(c.getCedula());
        dto.setTelefono(c.getTelefono());
        dto.setRuc(c.getRuc());
        dto.setEspecialidad(c.getEspecialidad());
        dto.setActivo(c.getActivo());
        return dto;
    }

    public void updateEntity(Contratista c, ContratistaRequestDTO dto) {
        c.setNombre(dto.getNombre());
        c.setCedula(dto.getCedula());
        c.setTelefono(dto.getTelefono());
        c.setRuc(dto.getRuc());
        c.setEspecialidad(dto.getEspecialidad());
        c.setActivo(dto.getActivo());
    }
}
