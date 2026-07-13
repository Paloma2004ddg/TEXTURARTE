package com.texturarte.backend.service;

import com.texturarte.backend.dto.PagoFacturaRequestDTO;
import com.texturarte.backend.dto.PagoFacturaResponseDTO;

import java.util.List;

public interface PagoFacturaService {

    List<PagoFacturaResponseDTO> findAll();
    PagoFacturaResponseDTO findById(Long id);
    PagoFacturaResponseDTO save(PagoFacturaRequestDTO dto);
    PagoFacturaResponseDTO update(Long id, PagoFacturaRequestDTO dto);
}

