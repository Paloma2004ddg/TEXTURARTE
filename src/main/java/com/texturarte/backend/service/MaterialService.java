package com.texturarte.backend.service;

import com.texturarte.backend.dto.MaterialRequestDTO;
import com.texturarte.backend.dto.MaterialResponseDTO;

import java.util.List;

public interface MaterialService {
    List<MaterialResponseDTO> findAll();
    MaterialResponseDTO findById(Long id);
    MaterialResponseDTO save(MaterialRequestDTO dto);
    MaterialResponseDTO update(Long id, MaterialRequestDTO dto);
    void delete(Long id);
}
