package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.MaterialRequestDTO;
import com.texturarte.backend.dto.MaterialResponseDTO;
import com.texturarte.backend.mapper.MaterialMapper;
import com.texturarte.backend.model.Material;
import com.texturarte.backend.repository.DetalleCompraRepository;
import com.texturarte.backend.repository.MaterialRepository;
import com.texturarte.backend.repository.UsoMaterialRepository;
import com.texturarte.backend.service.MaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MaterialServiceImpl implements MaterialService {

    @Autowired private MaterialRepository materialRepository;
    @Autowired private DetalleCompraRepository detalleCompraRepository;
    @Autowired private UsoMaterialRepository usoMaterialRepository;

    @Override
    public List<MaterialResponseDTO> findAll() {
        return materialRepository.findAll().stream().map(MaterialMapper::toDTO).toList();
    }

    @Override
    public MaterialResponseDTO findById(Long id) {
        return materialRepository.findById(id).map(MaterialMapper::toDTO).orElse(null);
    }

    @Override
    public MaterialResponseDTO save(MaterialRequestDTO dto) {
        Material m = new Material();
        m.setNombre(dto.getNombre());
        m.setUnidadMedida(dto.getUnidadMedida());
        materialRepository.save(m);
        return MaterialMapper.toDTO(m);
    }

    @Override
    public MaterialResponseDTO update(Long id, MaterialRequestDTO dto) {
        Material m = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material no encontrado"));
        m.setNombre(dto.getNombre());
        m.setUnidadMedida(dto.getUnidadMedida());
        materialRepository.save(m);
        return MaterialMapper.toDTO(m);
    }

    @Override
    public void delete(Long id) {

        boolean usadoEnCompras =
                detalleCompraRepository.existsByMaterial_IdMaterial(id);

        boolean usadoEnUsos =
                usoMaterialRepository.existsByMaterial_IdMaterial(id);

        if (usadoEnCompras || usadoEnUsos) {
            throw new RuntimeException(
                    "No se puede eliminar: material ya utilizado en compras o usos."
            );
        }

        materialRepository.deleteById(id);
    }

}
