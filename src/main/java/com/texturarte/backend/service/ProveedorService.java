package com.texturarte.backend.service;

import com.texturarte.backend.dto.ProveedorRequestDTO;
import com.texturarte.backend.dto.ProveedorResponseDTO;

import java.util.List;

public interface ProveedorService {

    List<ProveedorResponseDTO> findAll();

    ProveedorResponseDTO findById(Long id);

    ProveedorResponseDTO create(ProveedorRequestDTO dto);

    ProveedorResponseDTO update(Long id, ProveedorRequestDTO dto);

    void delete(Long id);
}
