package com.texturarte.backend.service;

import com.texturarte.backend.dto.CuentasPorPagarRequestDTO;
import com.texturarte.backend.dto.CuentasPorPagarResponseDTO;

import java.util.List;

public interface CuentasPorPagarService {

    List<CuentasPorPagarResponseDTO> findAll();
    CuentasPorPagarResponseDTO findById(Long id);
    CuentasPorPagarResponseDTO save(CuentasPorPagarRequestDTO dto);
    CuentasPorPagarResponseDTO update(Long id, CuentasPorPagarRequestDTO dto);
}