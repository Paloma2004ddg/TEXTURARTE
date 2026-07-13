package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.MovimientoHerramientaRequestDTO;
import com.texturarte.backend.dto.MovimientoHerramientaResponseDTO;
import com.texturarte.backend.mapper.MovimientoHerramientaMapper;
import com.texturarte.backend.model.MovimientoHerramienta;
import com.texturarte.backend.repository.HerramientaRepository;
import com.texturarte.backend.repository.MovimientoHerramientaRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.service.MovimientoHerramientaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovimientoHerramientaServiceImpl implements MovimientoHerramientaService {

    @Autowired
    private MovimientoHerramientaRepository repo;

    @Autowired
    private HerramientaRepository herramientaRepo;

    @Autowired
    private ObraRepository obraRepo;

    @Override
    public List<MovimientoHerramientaResponseDTO> findAll() {
        return repo.findAll().stream()
                .map(MovimientoHerramientaMapper::toDTO)
                .toList();
    }

    @Override
    public MovimientoHerramientaResponseDTO findById(Long id) {
        return repo.findById(id)
                .map(MovimientoHerramientaMapper::toDTO)
                .orElseThrow(() -> new RuntimeException("Movimiento no encontrado"));

    }

    @Override
    public MovimientoHerramientaResponseDTO save(MovimientoHerramientaRequestDTO dto) {

        MovimientoHerramienta m = new MovimientoHerramienta();
        updateEntity(m, dto);
        repo.save(m);

        return MovimientoHerramientaMapper.toDTO(m);
    }

    @Override
    public MovimientoHerramientaResponseDTO update(Long id, MovimientoHerramientaRequestDTO dto) {

        MovimientoHerramienta m = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Movimiento no encontrado"));

        updateEntity(m, dto);
        repo.save(m);

        return MovimientoHerramientaMapper.toDTO(m);
    }

    private void updateEntity(MovimientoHerramienta m, MovimientoHerramientaRequestDTO dto) {

        m.setFechaSalida(dto.getFechaSalida());
        m.setFechaRetorno(dto.getFechaRetorno());
        m.setReceptorId(dto.getReceptorId());

        if (dto.getHerramientaId() != null) {
            m.setHerramienta(
                    herramientaRepo.findById(dto.getHerramientaId()).orElse(null)
            );
        }

        if (dto.getObraId() != null) {
            m.setObra(
                    obraRepo.findById(dto.getObraId()).orElse(null)
            );
        }
    }
}
