// 📌 5️⃣ Service — PagoContratistaService.java
package com.texturarte.backend.service;

import com.texturarte.backend.dto.PagoContratistaRequestDTO;
import com.texturarte.backend.dto.PagoContratistaResponseDTO;

import java.util.List;

public interface PagoContratistaService {

    List<PagoContratistaResponseDTO> findAll();
    PagoContratistaResponseDTO findById(Long id);
    PagoContratistaResponseDTO save(PagoContratistaRequestDTO dto);
    PagoContratistaResponseDTO update(Long id, PagoContratistaRequestDTO dto);
}
