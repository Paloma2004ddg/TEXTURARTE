package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.FiscalRequestDTO;
import com.texturarte.backend.dto.FiscalResponseDTO;
import com.texturarte.backend.model.Fiscal;
import org.springframework.stereotype.Component;

@Component
public class FiscalMapper {

    public FiscalResponseDTO toResponse(Fiscal fiscal) {
        if (fiscal == null) return null;

        FiscalResponseDTO dto = new FiscalResponseDTO();
        dto.setIdFiscal(fiscal.getIdFiscal());
        dto.setNombre(fiscal.getNombre());
        dto.setCargo(fiscal.getCargo());
        dto.setTelefono(fiscal.getTelefono());
        dto.setEstado(fiscal.getEstado());
        return dto;
    }

    public Fiscal toEntity(FiscalRequestDTO dto) {
        if (dto == null) return null;

        Fiscal f = new Fiscal();
        f.setNombre(dto.getNombre());
        f.setCargo(dto.getCargo());
        f.setTelefono(dto.getTelefono());
        f.setEstado(dto.getEstado());
        return f;
    }

    public void updateEntityFromDto(FiscalRequestDTO dto, Fiscal f) {
        if (dto == null || f == null) return;

        f.setNombre(dto.getNombre());
        f.setCargo(dto.getCargo());
        f.setTelefono(dto.getTelefono());
        f.setEstado(dto.getEstado());
    }
}
