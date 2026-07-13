package com.texturarte.backend.service;

import com.texturarte.backend.dto.ProduccionRequestDTO;
import com.texturarte.backend.dto.ProduccionResponseDTO;

import java.util.List;

public interface ProduccionService {

    List<ProduccionResponseDTO> findAll();
    ProduccionResponseDTO findById(Long id);
    ProduccionResponseDTO save(ProduccionRequestDTO dto);
    ProduccionResponseDTO update(Long id, ProduccionRequestDTO dto);
}
