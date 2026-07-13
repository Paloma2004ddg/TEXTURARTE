package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.CompraRequestDTO;
import com.texturarte.backend.dto.CompraResponseDTO;
import com.texturarte.backend.dto.DetalleCompraRequestDTO;
import com.texturarte.backend.mapper.CompraMapper;
import com.texturarte.backend.model.Compra;
import com.texturarte.backend.model.DetalleCompra;
import com.texturarte.backend.model.Material;
import com.texturarte.backend.model.Proveedor;
import com.texturarte.backend.repository.CompraRepository;
import com.texturarte.backend.repository.MaterialRepository;
import com.texturarte.backend.repository.ProveedorRepository;
import com.texturarte.backend.service.CompraService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CompraServiceImpl implements CompraService {

    @Autowired private CompraRepository compraRepository;
    @Autowired private ProveedorRepository proveedorRepository;
    @Autowired private MaterialRepository materialRepository;

    @Override
    public List<CompraResponseDTO> findAll() {
        return compraRepository.findAll().stream().map(CompraMapper::toDTO).toList();
    }

    @Override
    public CompraResponseDTO findById(Long id) {
        return compraRepository.findById(id).map(CompraMapper::toDTO).orElse(null);
    }

    @Override
    public CompraResponseDTO save(CompraRequestDTO dto) {
        if (dto.getDetalles() == null || dto.getDetalles().isEmpty()) {
            throw new RuntimeException("La compra debe tener al menos 1 detalle.");
        }

        Proveedor p = proveedorRepository.findById(dto.getProveedorId())
                .orElseThrow(() -> new RuntimeException("Proveedor no encontrado"));

        Compra c = new Compra();
        c.setProveedor(p);
        c.setFecha(dto.getFecha());

        BigDecimal total = BigDecimal.ZERO;

        for (DetalleCompraRequestDTO det : dto.getDetalles()) {
            Material m = materialRepository.findById(det.getMaterialId())
                    .orElseThrow(() -> new RuntimeException("Material no encontrado: " + det.getMaterialId()));

            DetalleCompra d = new DetalleCompra();
            d.setCompra(c);
            d.setMaterial(m);
            d.setCantidad(det.getCantidad());
            d.setPrecioUnitario(det.getPrecioUnitario());

            c.getDetalles().add(d);

            total = total.add(det.getCantidad().multiply(det.getPrecioUnitario()));
        }

        c.setTotal(total);

        compraRepository.save(c);
        return CompraMapper.toDTO(c);
    }

}
