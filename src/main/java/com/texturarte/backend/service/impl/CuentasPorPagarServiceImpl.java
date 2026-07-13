package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.CuentasPorPagarRequestDTO;
import com.texturarte.backend.dto.CuentasPorPagarResponseDTO;
import com.texturarte.backend.mapper.CuentasPorPagarMapper;
import com.texturarte.backend.model.CuentasPorPagar;
import com.texturarte.backend.repository.CuentasPorPagarRepository;
import com.texturarte.backend.repository.ProveedorRepository;
import com.texturarte.backend.service.CuentasPorPagarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CuentasPorPagarServiceImpl implements CuentasPorPagarService {

    @Autowired
    private CuentasPorPagarRepository repository;

    @Autowired
    private ProveedorRepository proveedorRepository;

    @Override
    public List<CuentasPorPagarResponseDTO> findAll() {
        return repository.findAll().stream().map(CuentasPorPagarMapper::toDTO).toList();
    }

    @Override
    public CuentasPorPagarResponseDTO findById(Long id) {
        return repository.findById(id).map(CuentasPorPagarMapper::toDTO).orElse(null);
    }

    @Override
    public CuentasPorPagarResponseDTO save(CuentasPorPagarRequestDTO dto) {
        CuentasPorPagar cxp = new CuentasPorPagar();
        updateEntity(cxp, dto);
        repository.save(cxp);
        return CuentasPorPagarMapper.toDTO(cxp);
    }

    @Override
    public CuentasPorPagarResponseDTO update(Long id, CuentasPorPagarRequestDTO dto) {
        CuentasPorPagar cxp = repository.findById(id).orElseThrow(() -> new RuntimeException("CXP no encontrado"));
        updateEntity(cxp, dto);
        repository.save(cxp);
        return CuentasPorPagarMapper.toDTO(cxp);
    }

    private void updateEntity(CuentasPorPagar cxp, CuentasPorPagarRequestDTO dto){
        cxp.setFechaCreacion(dto.getFechaCreacion());
        cxp.setMontoTotal(dto.getMontoTotal());
        cxp.setEstado(dto.getEstado());

        if(dto.getProveedorId() != null){
            cxp.setProveedor(proveedorRepository.findById(dto.getProveedorId()).orElse(null));
        }
    }
}
