package com.texturarte.backend.service;

import com.texturarte.backend.dto.MovimientosFinancierosRequestDTO;
import com.texturarte.backend.dto.MovimientosFinancierosResponseDTO;

import java.util.List;

public interface MovimientosFinancierosService {

    List<MovimientosFinancierosResponseDTO> findAll();
    MovimientosFinancierosResponseDTO findById(Long id);
    MovimientosFinancierosResponseDTO save(MovimientosFinancierosRequestDTO dto);
    MovimientosFinancierosResponseDTO update(Long id, MovimientosFinancierosRequestDTO dto);
}
