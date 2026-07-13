package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.EtapaPinturaRequest;
import com.texturarte.backend.dto.EtapaPinturaResponse;
import com.texturarte.backend.mapper.EtapaPinturaMapper;
import com.texturarte.backend.model.EtapaPintura;
import com.texturarte.backend.model.Obra;
import com.texturarte.backend.repository.EtapaPinturaRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.service.EtapaPinturaService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EtapaPinturaServiceImpl implements EtapaPinturaService {

    private final EtapaPinturaRepository repository;
    private final ObraRepository obraRepository;
    private final EtapaPinturaMapper mapper;

    @Override
    public EtapaPinturaResponse save(EtapaPinturaRequest request) {

        Obra obra = obraRepository.findById(request.getObra_id())
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        EtapaPintura etapa = mapper.toEntity(request, obra);
        repository.save(etapa);

        return mapper.toResponse(etapa);
    }

    @Override
    public EtapaPinturaResponse update(Long id, EtapaPinturaRequest request) {

        EtapaPintura etapa = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Etapa no encontrada"));

        Obra obra = obraRepository.findById(request.getObra_id())
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        mapper.update(etapa, request, obra);
        repository.save(etapa);

        return mapper.toResponse(etapa);
    }

    @Override
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Etapa no encontrada");
        }
        repository.deleteById(id);
    }

    @Override
    public EtapaPinturaResponse findById(Long id) {
        EtapaPintura etapa = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Etapa no encontrada"));
        return mapper.toResponse(etapa);
    }

    @Override
    public List<EtapaPinturaResponse> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<EtapaPinturaResponse> findByObra(Long obraId) {
        return repository.findByObraIdObra(obraId)
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }
}
