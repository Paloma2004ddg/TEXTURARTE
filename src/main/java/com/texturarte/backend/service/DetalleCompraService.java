package com.texturarte.backend.service;

import com.texturarte.backend.dto.DetalleCompraRequestDTO;
import com.texturarte.backend.dto.DetalleCompraResponseDTO;

import java.util.List;

public interface DetalleCompraService {

    List<DetalleCompraResponseDTO> findByCompra(Long compraId);

    DetalleCompraResponseDTO save(Long compraId, DetalleCompraRequestDTO dto);

    void delete(Long id);
}
