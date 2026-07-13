package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.AvanceObraRequest;
import com.texturarte.backend.dto.AvanceObraResponse;
import com.texturarte.backend.mapper.AvanceObraMapper;
import com.texturarte.backend.model.*;
import com.texturarte.backend.repository.*;
import com.texturarte.backend.service.AvanceObraService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AvanceObraServiceImpl implements AvanceObraService {

    private final AvanceObraRepository repository;
    private final ObraRepository obraRepository;
    private final FiscalRepository fiscalRepository;
    private final EtapaPinturaRepository etapaRepository;
    private final AvanceObraMapper mapper;

    @Override
    public AvanceObraResponse save(AvanceObraRequest req) {

        Obra obra = obraRepository.findById(req.getObra_id())
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        Fiscal fiscal = fiscalRepository.findById(req.getIdFiscal())
                .orElseThrow(() -> new RuntimeException("Fiscal no encontrado"));

        EtapaPintura etapa = etapaRepository.findById(req.getEtapa_id())
                .orElseThrow(() -> new RuntimeException("Etapa no encontrada"));

        AvanceObra avance = mapper.toEntity(req, obra, fiscal, etapa);
        repository.save(avance);

        return mapper.toResponse(avance);
    }

    @Override
    public AvanceObraResponse update(Long id, AvanceObraRequest req) {

        AvanceObra avance = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Avance no encontrado"));

        Obra obra = obraRepository.findById(req.getObra_id())
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        Fiscal fiscal = fiscalRepository.findById(req.getIdFiscal())
                .orElseThrow(() -> new RuntimeException("Fiscal no encontrado"));


        EtapaPintura etapa = etapaRepository.findById(req.getEtapa_id())
                .orElseThrow(() -> new RuntimeException("Etapa no encontrada"));

        mapper.update(avance, req, obra, fiscal, etapa);
        repository.save(avance);

        return mapper.toResponse(avance);
    }

    @Override
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Avance no encontrado");
        }
        repository.deleteById(id);
    }

    @Override
    public AvanceObraResponse findById(Long id) {
        return repository.findById(id)
                .map(mapper::toResponse)
                .orElseThrow(() -> new RuntimeException("Avance no encontrado"));
    }

    @Override
    public List<AvanceObraResponse> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<AvanceObraResponse> findByObra(Long obraId) {
        return repository.findByObraIdObra(obraId)
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }
}
