package com.texturarte.backend.service;

import com.texturarte.backend.dto.CompraRequestDTO;
import com.texturarte.backend.dto.CompraResponseDTO;

import java.util.List;

public interface CompraService {
    List<CompraResponseDTO> findAll();
    CompraResponseDTO findById(Long id);
    CompraResponseDTO save(CompraRequestDTO dto);

    // NO editar, NO eliminar
}
