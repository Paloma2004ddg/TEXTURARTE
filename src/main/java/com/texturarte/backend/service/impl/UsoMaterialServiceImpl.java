package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.UsoMaterialRequestDTO;
import com.texturarte.backend.dto.UsoMaterialResponseDTO;
import com.texturarte.backend.mapper.UsoMaterialMapper;
import com.texturarte.backend.model.Material;
import com.texturarte.backend.model.Obra;
import com.texturarte.backend.model.UsoMaterial;
import com.texturarte.backend.repository.DetalleCompraRepository;
import com.texturarte.backend.repository.MaterialRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.repository.UsoMaterialRepository;
import com.texturarte.backend.service.UsoMaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class UsoMaterialServiceImpl implements UsoMaterialService {

    @Autowired private UsoMaterialRepository usoMaterialRepository;
    @Autowired private ObraRepository obraRepository;
    @Autowired private MaterialRepository materialRepository;
    @Autowired private DetalleCompraRepository detalleCompraRepository;

    @Override
    public List<UsoMaterialResponseDTO> findAll() {
        return usoMaterialRepository.findAll().stream().map(UsoMaterialMapper::toDTO).toList();
    }

    @Override
    public UsoMaterialResponseDTO findById(Long id) {
        return usoMaterialRepository.findById(id).map(UsoMaterialMapper::toDTO).orElse(null);
    }

    @Override
    public UsoMaterialResponseDTO save(UsoMaterialRequestDTO dto) {
        Obra obra = obraRepository.findById(dto.getObraId())
                .orElseThrow(() -> new RuntimeException("Obra no encontrada"));

        Material mat = materialRepository.findById(dto.getMaterialId())
                .orElseThrow(() -> new RuntimeException("Material no encontrado"));

        // Validación stock (global): comprado - usado >= nuevo uso
        BigDecimal comprado = detalleCompraRepository.sumCantidadCompradaByMaterial(dto.getMaterialId());
        BigDecimal usado = usoMaterialRepository.sumCantidadUsadaByMaterial(dto.getMaterialId());

        BigDecimal disponible = comprado.subtract(usado);
        if (dto.getCantidadUsada().compareTo(disponible) > 0) {
            throw new RuntimeException("Stock insuficiente. Disponible: " + disponible);
        }

        UsoMaterial u = new UsoMaterial();
        u.setObra(obra);
        u.setMaterial(mat);
        u.setCantidadUsada(dto.getCantidadUsada());
        u.setFecha(dto.getFecha());

        usoMaterialRepository.save(u);
        return UsoMaterialMapper.toDTO(u);
    }

    @Override
    public void delete(Long id) {
        usoMaterialRepository.deleteById(id);
    }
}
