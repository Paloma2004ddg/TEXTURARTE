package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.ConstructoraRequestDTO;
import com.texturarte.backend.dto.ConstructoraResponseDTO;
import com.texturarte.backend.mapper.ConstructoraMapper;
import com.texturarte.backend.model.Constructora;
import com.texturarte.backend.repository.ConstructoraRepository;
import com.texturarte.backend.service.ConstructoraService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ConstructoraServiceImpl implements ConstructoraService {

    private final ConstructoraRepository repo;
    private final ConstructoraMapper mapper;

    public ConstructoraServiceImpl(ConstructoraRepository repo, ConstructoraMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    @Override
    public List<ConstructoraResponseDTO> findAll() {
        return repo.findAll().stream().map(mapper::toDTO).toList();
    }

    @Override
    public List<ConstructoraResponseDTO> search(String filtro) {
        return repo
                .findByNombreContainingIgnoreCaseOrRucContaining(filtro, filtro)
                .stream()
                .map(mapper::toDTO)
                .toList();
    }

    @Override
    public ConstructoraResponseDTO findById(Long id) {
        Constructora c = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Constructora no encontrada"));
        return mapper.toDTO(c);
    }

    @Override
    public ConstructoraResponseDTO create(ConstructoraRequestDTO dto) {

        // VALIDAR DUPLICADOS
        if (repo.findByNombreIgnoreCase(dto.getNombre()).isPresent())
            throw new RuntimeException("Ya existe una constructora con ese nombre");

        if (repo.findByRuc(dto.getRuc()).isPresent())
            throw new RuntimeException("Ya existe una constructora con ese RUC");

        Constructora c = mapper.toEntity(dto);
        repo.save(c);
        return mapper.toDTO(c);
    }

    @Override
    public ConstructoraResponseDTO update(Long id, ConstructoraRequestDTO dto) {
        Constructora c = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Constructora no encontrada"));

        // VALIDAR DUPLICADOS (excepto sí misma)
        repo.findByNombreIgnoreCase(dto.getNombre()).ifPresent(other -> {
            if (!other.getId().equals(id)) {
                throw new RuntimeException("Ya existe otra constructora con ese nombre");
            }
        });

        repo.findByRuc(dto.getRuc()).ifPresent(other -> {
            if (!other.getId().equals(id)) {
                throw new RuntimeException("Ya existe otra constructora con ese RUC");
            }
        });

        mapper.updateEntity(c, dto);
        repo.save(c);
        return mapper.toDTO(c);
    }

    @Override
    public void delete(Long id) {
        Constructora c = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Constructora no encontrada"));

        if (c.getObras() != null && !c.getObras().isEmpty())
            throw new RuntimeException("No se puede eliminar, tiene obras asociadas");

        repo.delete(c);
    }
}
