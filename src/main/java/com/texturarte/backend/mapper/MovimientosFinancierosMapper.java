package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.MovimientosFinancierosResponseDTO;
import com.texturarte.backend.model.MovimientosFinancieros;

public class MovimientosFinancierosMapper {

    public static MovimientosFinancierosResponseDTO toDTO(MovimientosFinancieros m) {
        MovimientosFinancierosResponseDTO dto = new MovimientosFinancierosResponseDTO();
        dto.setIdMovimiento(m.getIdMovimiento());
        dto.setFecha(m.getFecha());
        dto.setTipo(m.getTipo());
        dto.setCategoria(m.getCategoria());
        dto.setDescripcion(m.getDescripcion());
        dto.setMonto(m.getMonto());
        dto.setFuente(m.getFuente());
        dto.setReferenciaId(m.getReferenciaId());

        if (m.getObra() != null) {
            dto.setObraId(m.getObra().getIdObra());
            dto.setObraNombre(m.getObra().getNombre());
        }

        return dto;
    }
}