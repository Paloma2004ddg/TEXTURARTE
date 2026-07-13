package com.texturarte.backend.mapper;
import com.texturarte.backend.dto.FacturaResponseDTO;
import com.texturarte.backend.model.Factura;

import java.util.stream.Collectors;


public class FacturaMapper {
    public static FacturaResponseDTO toDTO(Factura factura) {

        FacturaResponseDTO dto = new FacturaResponseDTO();

        dto.setIdFactura(factura.getIdFactura());
        dto.setFecha(factura.getFecha());
        dto.setMontoTotal(factura.getMontoTotal());
        dto.setEstado(factura.getEstado());
        dto.setNumeroFactura(factura.getNumeroFactura());
        dto.setObservacion(factura.getObservacion());
        dto.setObraNombre(factura.getObra() != null ? factura.getObra().getNombre() : null);

        if(factura.getPagos() != null){
            dto.setPagos(factura.getPagos().stream()
                    .map(PagoFacturaMapper::toDTO)
                    .collect(Collectors.toList()));
        }

        return dto;
    }

}
