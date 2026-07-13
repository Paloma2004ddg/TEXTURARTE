package com.texturarte.backend.service;

import com.texturarte.backend.dto.HerramientaRequestDTO;
import com.texturarte.backend.dto.HerramientaResponseDTO;
import java.util.List;

public interface HerramientaService {
    List<HerramientaResponseDTO> findAll();
    HerramientaResponseDTO findById(Long id);
    HerramientaResponseDTO save(HerramientaRequestDTO dto);
    HerramientaResponseDTO update(Long id, HerramientaRequestDTO dto);
}