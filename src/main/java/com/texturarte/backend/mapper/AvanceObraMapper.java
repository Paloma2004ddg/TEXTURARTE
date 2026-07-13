package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.AvanceObraRequest;
import com.texturarte.backend.dto.AvanceObraResponse;
import com.texturarte.backend.model.*;
import org.springframework.stereotype.Component;

@Component
public class AvanceObraMapper {

    public AvanceObra toEntity(AvanceObraRequest dto, Obra obra, Fiscal fiscal, EtapaPintura etapa) {
        return AvanceObra.builder()
                .obra(obra)
                .fiscal(fiscal)
                .etapa(etapa)
                .piso_sector(dto.getPiso_sector())
                .porcentaje_avance(dto.getPorcentaje_avance())
                .fecha((dto.getFecha()))
                .foto(dto.getFoto())
                .build();
    }

    public AvanceObraResponse toResponse(AvanceObra a) {
        return AvanceObraResponse.builder()
                .id_avance(a.getId_avance())
                .obra_id(a.getObra().getIdObra())
                .obra_nombre(a.getObra().getNombre())
                .idFiscal(a.getFiscal().getIdFiscal())
                .fiscal_nombre(a.getFiscal().getNombre())
                .etapa_id(a.getEtapa().getId_etapa())
                .etapa_nombre(a.getEtapa().getNombre_etapa())
                .piso_sector(a.getPiso_sector())
                .porcentaje_avance(a.getPorcentaje_avance())
                .fecha(a.getFecha().toString())
                .foto(a.getFoto())
                .build();
    }

    public void update(AvanceObra a, AvanceObraRequest dto, Obra obra, Fiscal fiscal, EtapaPintura etapa) {
        a.setObra(obra);
        a.setFiscal(fiscal);
        a.setEtapa(etapa);
        a.setPiso_sector(dto.getPiso_sector());
        a.setPorcentaje_avance(dto.getPorcentaje_avance());
        a.setFecha((dto.getFecha()));
        a.setFoto(dto.getFoto());
    }
}
