package com.texturarte.backend.service;

import com.texturarte.backend.dto.HerramientaPersonalRequestDTO;
import com.texturarte.backend.dto.HerramientaPersonalResponseDTO;

import java.util.List;

public interface HerramientaPersonalService {

    List<HerramientaPersonalResponseDTO> findAll();
    HerramientaPersonalResponseDTO findById(Long id);
    HerramientaPersonalResponseDTO save(HerramientaPersonalRequestDTO dto);
    HerramientaPersonalResponseDTO update(Long id, HerramientaPersonalRequestDTO dto);
}
