package com.texturarte.backend.service;

import com.texturarte.backend.dto.UsoMaterialRequestDTO;
import com.texturarte.backend.dto.UsoMaterialResponseDTO;

import java.util.List;

public interface UsoMaterialService {
    List<UsoMaterialResponseDTO> findAll();
    UsoMaterialResponseDTO findById(Long id);
    UsoMaterialResponseDTO save(UsoMaterialRequestDTO dto);

    // no editar
    void delete(Long id);
}
