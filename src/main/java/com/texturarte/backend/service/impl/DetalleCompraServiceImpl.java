package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.DetalleCompraRequestDTO;
import com.texturarte.backend.dto.DetalleCompraResponseDTO;
import com.texturarte.backend.mapper.DetalleCompraMapper;
import com.texturarte.backend.model.Compra;
import com.texturarte.backend.model.DetalleCompra;
import com.texturarte.backend.model.Material;
import com.texturarte.backend.repository.CompraRepository;
import com.texturarte.backend.repository.DetalleCompraRepository;
import com.texturarte.backend.repository.MaterialRepository;
import com.texturarte.backend.service.DetalleCompraService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DetalleCompraServiceImpl implements DetalleCompraService {

    private final DetalleCompraRepository repository;
    private final CompraRepository compraRepository;
    private final MaterialRepository materialRepository;

    public DetalleCompraServiceImpl(
            DetalleCompraRepository repository,
            CompraRepository compraRepository,
            MaterialRepository materialRepository
    ) {
        this.repository = repository;
        this.compraRepository = compraRepository;
        this.materialRepository = materialRepository;
    }

    @Override
    public List<DetalleCompraResponseDTO> findByCompra(Long compraId) {
        return repository.findByCompra_IdCompra(compraId)
                .stream()
                .map(DetalleCompraMapper::toResponse)
                .toList();
    }

    @Override
    public DetalleCompraResponseDTO save(Long compraId, DetalleCompraRequestDTO dto) {

        if (dto.getCantidad().signum() <= 0 || dto.getPrecioUnitario().signum() <= 0) {
            throw new IllegalArgumentException("Cantidad y precio deben ser mayores a cero");
        }

        Compra compra = compraRepository.findById(compraId)
                .orElseThrow(() -> new RuntimeException("Compra no encontrada"));

        Material material = materialRepository.findById(dto.getMaterialId())
                .orElseThrow(() -> new RuntimeException("Material no encontrado"));

        DetalleCompra detalle = DetalleCompraMapper.toEntity(dto, compra, material);
        DetalleCompra saved = repository.save(detalle);

        return DetalleCompraMapper.toResponse(saved);
    }

    @Override
    public void delete(Long id) {
        DetalleCompra detalle = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Detalle de compra no encontrado"));

        repository.delete(detalle);
    }
}
