package com.texturarte.backend.service;

import com.texturarte.backend.dto.FacturaRequestDTO;
import com.texturarte.backend.dto.FacturaResponseDTO;

import java.util.List;

public interface FacturaService {

    List<FacturaResponseDTO> findAll();
    FacturaResponseDTO findById(Long id);
    FacturaResponseDTO save(FacturaRequestDTO dto);
    FacturaResponseDTO update(Long id, FacturaRequestDTO dto);
}

