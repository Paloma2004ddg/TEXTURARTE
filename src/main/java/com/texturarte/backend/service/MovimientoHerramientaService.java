package com.texturarte.backend.service;

import com.texturarte.backend.dto.MovimientoHerramientaRequestDTO;
import com.texturarte.backend.dto.MovimientoHerramientaResponseDTO;

import java.util.List;

public interface MovimientoHerramientaService {

    List<MovimientoHerramientaResponseDTO> findAll();
    MovimientoHerramientaResponseDTO findById(Long id);
    MovimientoHerramientaResponseDTO save(MovimientoHerramientaRequestDTO dto);
    MovimientoHerramientaResponseDTO update(Long id, MovimientoHerramientaRequestDTO dto);
}
