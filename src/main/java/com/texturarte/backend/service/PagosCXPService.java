package com.texturarte.backend.service;

import com.texturarte.backend.dto.PagosCXPRequestDTO;
import com.texturarte.backend.dto.PagosCXPResponseDTO;

import java.util.List;

public interface PagosCXPService {

    List<PagosCXPResponseDTO> findAll();
    PagosCXPResponseDTO findById(Long id);
    PagosCXPResponseDTO save(PagosCXPRequestDTO dto);
    PagosCXPResponseDTO update(Long id, PagosCXPRequestDTO dto);
}