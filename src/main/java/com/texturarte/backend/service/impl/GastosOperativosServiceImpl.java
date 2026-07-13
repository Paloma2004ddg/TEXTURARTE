package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.GastosOperativosRequestDTO;
import com.texturarte.backend.dto.GastosOperativosResponseDTO;
import com.texturarte.backend.mapper.GastosOperativosMapper;
import com.texturarte.backend.model.GastosOperativos;
import com.texturarte.backend.repository.GastosOperativosRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.repository.ProveedorRepository;
import com.texturarte.backend.service.GastosOperativosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GastosOperativosServiceImpl implements GastosOperativosService {

    @Autowired
    private GastosOperativosRepository repository;

    @Autowired
    private ObraRepository obraRepository;

    @Autowired
    private ProveedorRepository proveedorRepository;

    @Override
    public List<GastosOperativosResponseDTO> findAll() {
        return repository.findAll().stream().map(GastosOperativosMapper::toDTO).toList();
    }

    @Override
    public GastosOperativosResponseDTO findById(Long id) {
        return repository.findById(id).map(GastosOperativosMapper::toDTO).orElse(null);
    }

    @Override
    public GastosOperativosResponseDTO save(GastosOperativosRequestDTO dto) {
        GastosOperativos g = new GastosOperativos();
        updateEntity(g, dto);
        repository.save(g);
        return GastosOperativosMapper.toDTO(g);
    }

    @Override
    public GastosOperativosResponseDTO update(Long id, GastosOperativosRequestDTO dto) {
        GastosOperativos g = repository.findById(id).orElseThrow(() -> new RuntimeException("Gasto operativo no encontrado"));
        updateEntity(g, dto);
        repository.save(g);
        return GastosOperativosMapper.toDTO(g);
    }

    private void updateEntity(GastosOperativos g, GastosOperativosRequestDTO dto){
        g.setCategoria(dto.getCategoria());
        g.setDescripcion(dto.getDescripcion());
        g.setFecha(dto.getFecha());
        g.setMonto(dto.getMonto());

        if(dto.getObraId() != null){
            g.setObra(obraRepository.findById(dto.getObraId()).orElse(null));
        }

        if(dto.getProveedorId() != null){
            g.setProveedor(proveedorRepository.findById(dto.getProveedorId()).orElse(null));
        }
    }
}