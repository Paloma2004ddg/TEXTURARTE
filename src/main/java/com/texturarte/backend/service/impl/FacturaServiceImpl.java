package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.FacturaRequestDTO;
import com.texturarte.backend.dto.FacturaResponseDTO;
import com.texturarte.backend.mapper.FacturaMapper;
import com.texturarte.backend.model.Factura;
import com.texturarte.backend.repository.FacturaRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.service.FacturaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FacturaServiceImpl implements FacturaService {

    @Autowired
    private FacturaRepository facturaRepository;

    @Autowired
    private ObraRepository obraRepository;

    @Override
    public List<FacturaResponseDTO> findAll() {
        return facturaRepository.findAll().stream().map(FacturaMapper::toDTO).toList();
    }

    @Override
    public FacturaResponseDTO findById(Long id) {
        return facturaRepository.findById(id).map(FacturaMapper::toDTO).orElse(null);
    }

    @Override
    public FacturaResponseDTO save(FacturaRequestDTO dto) {
        Factura factura = new Factura();
        updateEntity(factura, dto);
        facturaRepository.save(factura);
        return FacturaMapper.toDTO(factura);
    }

    @Override
    public FacturaResponseDTO update(Long id, FacturaRequestDTO dto) {
        Factura factura = facturaRepository.findById(id).orElseThrow(() -> new RuntimeException("Factura no encontrada"));
        updateEntity(factura, dto);
        facturaRepository.save(factura);
        return FacturaMapper.toDTO(factura);
    }

    private void updateEntity(Factura factura, FacturaRequestDTO dto){
        factura.setFecha(dto.getFecha());
        factura.setMontoTotal(dto.getMontoTotal());
        factura.setEstado(dto.getEstado());
        factura.setNumeroFactura(dto.getNumeroFactura());
        factura.setObservacion(dto.getObservacion());

        if(dto.getObraId() != null){
            factura.setObra(obraRepository.findById(dto.getObraId()).orElse(null));
        }
    }
}
