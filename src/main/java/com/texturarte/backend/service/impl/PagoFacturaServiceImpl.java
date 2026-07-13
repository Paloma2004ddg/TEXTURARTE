package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.PagoFacturaRequestDTO;
import com.texturarte.backend.dto.PagoFacturaResponseDTO;
import com.texturarte.backend.mapper.PagoFacturaMapper;
import com.texturarte.backend.model.PagoFactura;
import com.texturarte.backend.repository.FacturaRepository;
import com.texturarte.backend.repository.PagoFacturaRepository;
import com.texturarte.backend.service.PagoFacturaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PagoFacturaServiceImpl implements PagoFacturaService {

    @Autowired
    private PagoFacturaRepository repository;

    @Autowired
    private FacturaRepository facturaRepository;

    @Override
    public List<PagoFacturaResponseDTO> findAll() {
        return repository.findAll().stream().map(PagoFacturaMapper::toDTO).toList();
    }

    @Override
    public PagoFacturaResponseDTO findById(Long id) {
        return repository.findById(id).map(PagoFacturaMapper::toDTO).orElse(null);
    }

    @Override
    public PagoFacturaResponseDTO save(PagoFacturaRequestDTO dto) {
        PagoFactura pago = new PagoFactura();
        updateEntity(pago, dto);
        repository.save(pago);
        return PagoFacturaMapper.toDTO(pago);
    }

    @Override
    public PagoFacturaResponseDTO update(Long id, PagoFacturaRequestDTO dto) {
        PagoFactura pago = repository.findById(id).orElseThrow(() -> new RuntimeException("Pago no encontrado"));
        updateEntity(pago, dto);
        repository.save(pago);
        return PagoFacturaMapper.toDTO(pago);
    }

    private void updateEntity(PagoFactura pago, PagoFacturaRequestDTO dto){
        pago.setFecha(dto.getFecha());
        pago.setMontoPagado(dto.getMontoPagado());
        pago.setSaldoRestante(dto.getSaldoRestante());

        if(dto.getFacturaId() != null){
            pago.setFactura(facturaRepository.findById(dto.getFacturaId()).orElse(null));
 }}
}