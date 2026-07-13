package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.ObraRequestDTO;
import com.texturarte.backend.dto.ObraResponseDTO;
import com.texturarte.backend.mapper.ObraMapper;
import com.texturarte.backend.model.*;
import com.texturarte.backend.repository.*;
import com.texturarte.backend.service.ObraService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ObraServiceImpl implements ObraService {

    @Autowired private ObraRepository obraRepository;
    @Autowired private ConstructoraRepository constructoraRepository;
    @Autowired private FiscalRepository fiscalRepository;
    @Autowired private ContratistaRepository contratistaRepository;

    @Override
    public List<ObraResponseDTO> findAll() {
        return obraRepository.findAll()
                .stream()
                .filter(Obra::getActivo)
                .map(ObraMapper::toDTO)
                .toList();
    }

    @Override
    public ObraResponseDTO findById(Long id) {
        return obraRepository.findById(id)
                .map(ObraMapper::toDTO)
                .orElse(null);
    }

    @Override
    public ObraResponseDTO save(ObraRequestDTO dto) {
        Obra o = new Obra();

        updateEntity(o, dto);
        obraRepository.save(o);

        return ObraMapper.toDTO(o);
    }

    @Override
    public ObraResponseDTO update(Long id, ObraRequestDTO dto) {
        Obra o = obraRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        updateEntity(o, dto);
        obraRepository.save(o);

        return ObraMapper.toDTO(o);
    }

    private void updateEntity(Obra o, ObraRequestDTO dto) {
        o.setNombre(dto.getNombre());
        o.setDireccion(dto.getDireccion());
        o.setEstado(dto.getEstado());
        o.setFechaInicio(dto.getFechaInicio() != null
                ? java.sql.Date.valueOf(dto.getFechaInicio())
                : null);

        o.setFechaFinEstimada(dto.getFechaFinEstimada() != null
                ? java.sql.Date.valueOf(dto.getFechaFinEstimada())
                : null);

        if (dto.getConstructoraId() != null)
            o.setConstructora(constructoraRepository.findById(dto.getConstructoraId()).orElse(null));

        if (dto.getFiscalId() != null)
            o.setFiscal(fiscalRepository.findById(dto.getFiscalId()).orElse(null));

        if (dto.getContratistaId() != null)
            o.setContratista(contratistaRepository.findById(dto.getContratistaId()).orElse(null));
    }

    @Override
    public void disable(Long id) {
        Obra o = obraRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        o.setActivo(false);
        obraRepository.save(o);
    }
}
