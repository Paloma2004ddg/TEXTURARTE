package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.EtapaPinturaRequest;
import com.texturarte.backend.dto.EtapaPinturaResponse;
import com.texturarte.backend.model.EtapaPintura;
import com.texturarte.backend.model.Obra;
import org.springframework.stereotype.Component;

@Component
public class EtapaPinturaMapper {

    public EtapaPintura toEntity(EtapaPinturaRequest dto, Obra obra) {
        return EtapaPintura.builder()
                .obra(obra)
                .nombre_etapa(dto.getNombre_etapa())
                .orden(dto.getOrden())
                .build();
    }

    public EtapaPinturaResponse toResponse(EtapaPintura etapa) {
        return EtapaPinturaResponse.builder()
                .id_etapa(etapa.getId_etapa())
                .nombre_etapa(etapa.getNombre_etapa())
                .orden(etapa.getOrden())
                .obra_id(etapa.getObra().getIdObra())
                .obra_nombre(etapa.getObra().getNombre())
                .build();
    }

    public void update(EtapaPintura etapa, EtapaPinturaRequest dto, Obra obra) {
        etapa.setObra(obra);
        etapa.setNombre_etapa(dto.getNombre_etapa());
        etapa.setOrden(dto.getOrden());
    }
}
