package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.HerramientaPersonalRequestDTO;
import com.texturarte.backend.dto.HerramientaPersonalResponseDTO;
import com.texturarte.backend.mapper.HerramientaPersonalMapper;
import com.texturarte.backend.model.HerramientaPersonal;
import com.texturarte.backend.repository.ContratistaRepository;
import com.texturarte.backend.repository.HerramientaPersonalRepository;
import com.texturarte.backend.service.HerramientaPersonalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HerramientaPersonalServiceImpl implements HerramientaPersonalService {

    @Autowired
    private HerramientaPersonalRepository repo;

    @Autowired
    private ContratistaRepository contratistaRepo;

    @Override
    public List<HerramientaPersonalResponseDTO> findAll() {
        return repo.findAll().stream()
                .map(HerramientaPersonalMapper::toDTO)
                .toList();
    }

    @Override
    public HerramientaPersonalResponseDTO findById(Long id) {
        return repo.findById(id)
                .map(HerramientaPersonalMapper::toDTO)
                .orElse(null);
    }

    @Override
    public HerramientaPersonalResponseDTO save(HerramientaPersonalRequestDTO dto) {

        HerramientaPersonal h = new HerramientaPersonal();
        updateEntity(h, dto);
        repo.save(h);

        return HerramientaPersonalMapper.toDTO(h);
    }

    @Override
    public HerramientaPersonalResponseDTO update(Long id, HerramientaPersonalRequestDTO dto) {

        HerramientaPersonal h = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Herramienta personal no encontrada"));

        updateEntity(h, dto);
        repo.save(h);

        return HerramientaPersonalMapper.toDTO(h);
    }

    private void updateEntity(HerramientaPersonal h, HerramientaPersonalRequestDTO dto) {

        h.setDescripcion(dto.getDescripcion());
        h.setFecha(dto.getFecha());
        h.setMonto(dto.getMonto());

        if (dto.getContratistaId() != null) {
            h.setContratista(
                    contratistaRepo.findById(dto.getContratistaId()).orElse(null)
            );
        }
    }
}
