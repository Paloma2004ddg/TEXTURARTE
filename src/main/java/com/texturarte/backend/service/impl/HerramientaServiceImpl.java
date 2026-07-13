package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.HerramientaRequestDTO;
import com.texturarte.backend.dto.HerramientaResponseDTO;
import com.texturarte.backend.mapper.HerramientaMapper;
import com.texturarte.backend.model.Herramienta;
import com.texturarte.backend.repository.HerramientaRepository;
import com.texturarte.backend.service.HerramientaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HerramientaServiceImpl implements HerramientaService {

    @Autowired
    private HerramientaRepository repo;

    @Override
    public List<HerramientaResponseDTO> findAll() {
        return repo.findAll().stream()
                .map(HerramientaMapper::toDTO)
                .toList();
    }

    @Override
    public HerramientaResponseDTO findById(Long id) {
        return repo.findById(id)
                .map(HerramientaMapper::toDTO)
                .orElse(null);
    }

    @Override
    public HerramientaResponseDTO save(HerramientaRequestDTO dto) {
        Herramienta h = new Herramienta();
        updateEntity(h, dto);
        repo.save(h);
        return HerramientaMapper.toDTO(h);
    }

    @Override
    public HerramientaResponseDTO update(Long id, HerramientaRequestDTO dto) {
        Herramienta h = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Herramienta no encontrada"));

        updateEntity(h, dto);
        repo.save(h);

        return HerramientaMapper.toDTO(h);
    }

    private void updateEntity(Herramienta h, HerramientaRequestDTO dto) {
        h.setNombre(dto.getNombre());
        h.setTipo(dto.getTipo());
        h.setEstado(dto.getEstado());
    }
}
