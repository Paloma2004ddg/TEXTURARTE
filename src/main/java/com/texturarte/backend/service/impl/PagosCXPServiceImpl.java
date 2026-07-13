package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.PagosCXPRequestDTO;
import com.texturarte.backend.dto.PagosCXPResponseDTO;
import com.texturarte.backend.mapper.PagosCXPMapper;
import com.texturarte.backend.model.PagosCXP;
import com.texturarte.backend.repository.CuentasPorPagarRepository;
import com.texturarte.backend.repository.PagosCXPRepository;
import com.texturarte.backend.service.PagosCXPService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PagosCXPServiceImpl implements PagosCXPService {

    @Autowired
    private PagosCXPRepository repository;

    @Autowired
    private CuentasPorPagarRepository cxpRepository;

    @Override
    public List<PagosCXPResponseDTO> findAll() {
        return repository.findAll().stream().map(PagosCXPMapper::toDTO).toList();
    }

    @Override
    public PagosCXPResponseDTO findById(Long id) {
        return repository.findById(id).map(PagosCXPMapper::toDTO).orElse(null);
    }

    @Override
    public PagosCXPResponseDTO save(PagosCXPRequestDTO dto) {
        PagosCXP pago = new PagosCXP();
        updateEntity(pago, dto);
        repository.save(pago);
        return PagosCXPMapper.toDTO(pago);
    }

    @Override
    public PagosCXPResponseDTO update(Long id, PagosCXPRequestDTO dto) {
        PagosCXP pago = repository.findById(id).orElseThrow(() -> new RuntimeException("Pago CXP no encontrado"));
        updateEntity(pago, dto);
        repository.save(pago);
        return PagosCXPMapper.toDTO(pago);
    }

    private void updateEntity(PagosCXP pago, PagosCXPRequestDTO dto){
        pago.setFecha(dto.getFecha());
        pago.setMonto(dto.getMonto());

        if(dto.getCxpId() != null){
            pago.setCxp(cxpRepository.findById(dto.getCxpId()).orElse(null));
        }
    }
}