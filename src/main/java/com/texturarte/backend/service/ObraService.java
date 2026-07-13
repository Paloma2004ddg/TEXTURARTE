package com.texturarte.backend.service;

import com.texturarte.backend.dto.ObraRequestDTO;
import com.texturarte.backend.dto.ObraResponseDTO;
import java.util.List;

public interface ObraService {
    List<ObraResponseDTO> findAll();
    ObraResponseDTO findById(Long id);
    ObraResponseDTO save(ObraRequestDTO dto);
    ObraResponseDTO update(Long id, ObraRequestDTO dto);
    void disable(Long id);
}
