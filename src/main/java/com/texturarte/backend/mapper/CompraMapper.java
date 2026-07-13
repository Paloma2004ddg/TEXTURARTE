package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.*;
import com.texturarte.backend.model.Compra;
import com.texturarte.backend.model.DetalleCompra;

import java.math.BigDecimal;
import java.util.List;

public class CompraMapper {

    public static CompraResponseDTO toDTO(Compra c) {

        CompraResponseDTO dto = new CompraResponseDTO();
        dto.setIdCompra(c.getIdCompra());
        dto.setFecha(c.getFecha());
        dto.setTotal(c.getTotal());

        if (c.getProveedor() != null) {
            dto.setProveedorId(c.getProveedor().getIdProveedor());
            dto.setProveedorNombre(c.getProveedor().getNombre());
        }

        List<DetalleCompraResponseDTO> detalles =
                c.getDetalles()
                        .stream()
                        .map(CompraMapper::toDetalleDTO)
                        .toList();

        dto.setDetalles(detalles);

        return dto;
    }

    // 🔽 ESTE MÉTODO FALTABA
    private static DetalleCompraResponseDTO toDetalleDTO(DetalleCompra detalle) {

        return DetalleCompraResponseDTO.builder()
                .id(detalle.getId())
                .materialId(detalle.getMaterial().getIdMaterial())
                .materialNombre(detalle.getMaterial().getNombre())
                .unidadMedida(detalle.getMaterial().getUnidadMedida())
                .cantidad(detalle.getCantidad())
                .precioUnitario(detalle.getPrecioUnitario())
                .subtotal(
                        detalle.getCantidad().multiply(detalle.getPrecioUnitario())
                )
                .build();
    }
}
