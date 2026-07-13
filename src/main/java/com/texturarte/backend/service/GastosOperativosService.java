package com.texturarte.backend.service;

import com.texturarte.backend.dto.GastosOperativosRequestDTO;
import com.texturarte.backend.dto.GastosOperativosResponseDTO;

import java.util.List;

public interface GastosOperativosService {

    List<GastosOperativosResponseDTO> findAll();
    GastosOperativosResponseDTO findById(Long id);
    GastosOperativosResponseDTO save(GastosOperativosRequestDTO dto);
    GastosOperativosResponseDTO update(Long id, GastosOperativosRequestDTO dto);
}