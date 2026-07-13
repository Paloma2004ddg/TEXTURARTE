package com.texturarte.backend.mapper;
import com.texturarte.backend.dto.PagoFacturaResponseDTO;
import com.texturarte.backend.model.PagoFactura;


public class PagoFacturaMapper {
    public static PagoFacturaResponseDTO toDTO(PagoFactura pago) {

        PagoFacturaResponseDTO dto = new PagoFacturaResponseDTO();
        dto.setIdPagoFactura(pago.getIdPagoFactura());
        dto.setFacturaId(pago.getFactura() != null ? pago.getFactura().getIdFactura() : null);
        dto.setFecha(pago.getFecha());
        dto.setMontoPagado(pago.getMontoPagado());
        dto.setSaldoRestante(pago.getSaldoRestante());

        return dto;
}

}
