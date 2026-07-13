package com.texturarte.backend.mapper;

import com.texturarte.backend.dto.DetalleCompraRequestDTO;
import com.texturarte.backend.dto.DetalleCompraResponseDTO;
import com.texturarte.backend.model.Compra;
import com.texturarte.backend.model.DetalleCompra;
import com.texturarte.backend.model.Material;

import java.math.BigDecimal;

public class DetalleCompraMapper {

    public static DetalleCompra toEntity(
            DetalleCompraRequestDTO dto,
            Compra compra,
            Material material
    ) {
        return DetalleCompra.builder()
                .compra(compra)
                .material(material)
                .cantidad(dto.getCantidad())
                .precioUnitario(dto.getPrecioUnitario())
                .build();
    }

    public static DetalleCompraResponseDTO toResponse(DetalleCompra entity) {
        BigDecimal subtotal = entity.getCantidad()
                .multiply(entity.getPrecioUnitario());

        return DetalleCompraResponseDTO.builder()
                .id(entity.getId())
                .materialId(entity.getMaterial().getIdMaterial())
                .materialNombre(entity.getMaterial().getNombre())
                .unidadMedida(entity.getMaterial().getUnidadMedida())
                .cantidad(entity.getCantidad())
                .precioUnitario(entity.getPrecioUnitario())
                .subtotal(subtotal)
                .build();
    }
}
