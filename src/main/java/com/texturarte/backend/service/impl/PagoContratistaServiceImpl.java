// 6️⃣ ServiceImpl — PagoContratistaServiceImpl.java
package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.PagoContratistaRequestDTO;
import com.texturarte.backend.dto.PagoContratistaResponseDTO;
import com.texturarte.backend.mapper.PagoContratistaMapper;
import com.texturarte.backend.model.PagoContratista;
import com.texturarte.backend.repository.ContratistaRepository;
import com.texturarte.backend.repository.PagoContratistaRepository;
import com.texturarte.backend.service.PagoContratistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PagoContratistaServiceImpl implements PagoContratistaService {

    @Autowired
    private PagoContratistaRepository pagoRepository;

    @Autowired
    private ContratistaRepository contratistaRepository;

    @Override
    public List<PagoContratistaResponseDTO> findAll() {
        return pagoRepository.findAll().stream()
                .map(PagoContratistaMapper::toDTO)
                .toList();
    }

    @Override
    public PagoContratistaResponseDTO findById(Long id) {
        return pagoRepository.findById(id)
                .map(PagoContratistaMapper::toDTO)
                .orElse(null);
    }

    @Override
    public PagoContratistaResponseDTO save(PagoContratistaRequestDTO dto) {

        PagoContratista pago = new PagoContratista();
        updateEntity(pago, dto);
        pagoRepository.save(pago);

        return PagoContratistaMapper.toDTO(pago);
    }

    @Override
    public PagoContratistaResponseDTO update(Long id, PagoContratistaRequestDTO dto) {

        PagoContratista pago = pagoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pago no encontrado"));

        updateEntity(pago, dto);
        pagoRepository.save(pago);

        return PagoContratistaMapper.toDTO(pago);
    }

    private void updateEntity(PagoContratista pago, PagoContratistaRequestDTO dto) {

        pago.setPeriodo(dto.getPeriodo());
        pago.setTotalProduccion(dto.getTotalProduccion());
        pago.setTotalDescuentos(dto.getTotalDescuentos());
        pago.setTotalAPagar(dto.getTotalAPagar());

        if (dto.getContratistaId() != null) {
            pago.setContratista(
                    contratistaRepository.findById(dto.getContratistaId()).orElse(null)
            );
        }
    }
}

