package com.texturarte.backend.service;

import com.texturarte.backend.dto.ConstructoraRequestDTO;
import com.texturarte.backend.dto.ConstructoraResponseDTO;

import java.util.List;

public interface ConstructoraService {

    List<ConstructoraResponseDTO> findAll();

    List<ConstructoraResponseDTO> search(String filtro);

    ConstructoraResponseDTO findById(Long id);

    ConstructoraResponseDTO create(ConstructoraRequestDTO dto);

    ConstructoraResponseDTO update(Long id, ConstructoraRequestDTO dto);

    void delete(Long id);
}
