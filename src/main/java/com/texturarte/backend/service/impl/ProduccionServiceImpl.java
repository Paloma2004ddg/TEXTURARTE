// 📌 6️⃣ ServiceImpl — ProduccionServiceImpl.java
package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.ProduccionRequestDTO;
import com.texturarte.backend.dto.ProduccionResponseDTO;
import com.texturarte.backend.mapper.ProduccionMapper;
import com.texturarte.backend.model.Produccion;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.repository.ProduccionRepository;
import com.texturarte.backend.service.ProduccionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProduccionServiceImpl implements ProduccionService {

    @Autowired
    private ProduccionRepository repo;

    @Autowired
    private ObraRepository obraRepo;

    @Override
    public List<ProduccionResponseDTO> findAll() {
        return repo.findAll().stream()
                .map(ProduccionMapper::toDTO)
                .toList();
    }

    @Override
    public ProduccionResponseDTO findById(Long id) {
        return repo.findById(id)
                .map(ProduccionMapper::toDTO)
                .orElse(null);
    }

    @Override
    public ProduccionResponseDTO save(ProduccionRequestDTO dto) {

        Produccion p = new Produccion();
        updateEntity(p, dto);
        repo.save(p);

        return ProduccionMapper.toDTO(p);
    }

    @Override
    public ProduccionResponseDTO update(Long id, ProduccionRequestDTO dto) {

        Produccion p = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Producción no encontrada"));

        updateEntity(p, dto);
        repo.save(p);

        return ProduccionMapper.toDTO(p);
    }

    private void updateEntity(Produccion p, ProduccionRequestDTO dto) {

        p.setFecha(dto.getFecha());
        p.setMetrosCuadrados(dto.getMetrosCuadrados());
        p.setTipoTrabajo(dto.getTipoTrabajo());
        p.setPorcentajeAvance(dto.getPorcentajeAvance());
        p.setCertificado(dto.getCertificado());
        p.setMontoCertificado(dto.getMontoCertificado());

        if (dto.getObraId() != null) {
            p.setObra(
                    obraRepo.findById(dto.getObraId()).orElse(null)
            );
        }
    }
}
