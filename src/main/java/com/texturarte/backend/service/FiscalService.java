package com.texturarte.backend.service;

import com.texturarte.backend.dto.FiscalRequestDTO;
import com.texturarte.backend.dto.FiscalResponseDTO;

import java.util.List;

public interface FiscalService {

    List<FiscalResponseDTO> findAll();

    FiscalResponseDTO findById(Long id);

    FiscalResponseDTO create(FiscalRequestDTO dto);

    FiscalResponseDTO update(Long id, FiscalRequestDTO dto);

    void delete(Long id);

    List<FiscalResponseDTO> search(String texto);
}
