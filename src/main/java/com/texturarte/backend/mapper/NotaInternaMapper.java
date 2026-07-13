package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.NotaInternaRequest;
import com.texturarte.backend.dto.NotaInternaResponse;
import com.texturarte.backend.model.*;

public class NotaInternaMapper {

    public static NotaInterna toEntity(
            NotaInternaRequest dto,
            Chofer chofer,
            Obra obraOrigen,
            Obra obraDestino
    ) {
        NotaInterna nota = new NotaInterna();
        nota.setChofer(chofer);
        nota.setObraOrigen(obraOrigen);
        nota.setObraDestino(obraDestino);
        nota.setReceptorId(dto.getReceptorId());
        nota.setFecha(dto.getFecha());
        return nota;
    }

    public static NotaInternaResponse toResponse(NotaInterna nota) {
        NotaInternaResponse dto = new NotaInternaResponse();
        dto.setIdNota(nota.getIdNota());

        if (nota.getChofer() != null) {
            dto.setChoferId(nota.getChofer().getIdChofer());
            dto.setChoferNombre(nota.getChofer().getNombre());
        }

        if (nota.getObraOrigen() != null) {
            dto.setObraOrigenId(nota.getObraOrigen().getIdObra());
        }

        if (nota.getObraDestino() != null) {
            dto.setObraDestinoId(nota.getObraDestino().getIdObra());
        }

        dto.setReceptorId(nota.getReceptorId());
        dto.setFecha(nota.getFecha());

        return dto;
    }
}
