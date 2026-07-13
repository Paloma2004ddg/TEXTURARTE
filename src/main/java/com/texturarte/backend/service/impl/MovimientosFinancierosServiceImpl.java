package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.MovimientosFinancierosRequestDTO;
import com.texturarte.backend.dto.MovimientosFinancierosResponseDTO;
import com.texturarte.backend.mapper.MovimientosFinancierosMapper;
import com.texturarte.backend.model.MovimientosFinancieros;
import com.texturarte.backend.repository.MovimientosFinancierosRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.service.MovimientosFinancierosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovimientosFinancierosServiceImpl implements MovimientosFinancierosService {

    @Autowired
    private MovimientosFinancierosRepository repository;

    @Autowired
    private ObraRepository obraRepository;

    @Override
    public List<MovimientosFinancierosResponseDTO> findAll() {
        return repository.findAll().stream().map(MovimientosFinancierosMapper::toDTO).toList();
    }

    @Override
    public MovimientosFinancierosResponseDTO findById(Long id) {
        return repository.findById(id).map(MovimientosFinancierosMapper::toDTO).orElse(null);
    }

    @Override
    public MovimientosFinancierosResponseDTO save(MovimientosFinancierosRequestDTO dto) {
        MovimientosFinancieros m = new MovimientosFinancieros();
        updateEntity(m, dto);
        repository.save(m);
        return MovimientosFinancierosMapper.toDTO(m);
    }

    @Override
    public MovimientosFinancierosResponseDTO update(Long id, MovimientosFinancierosRequestDTO dto) {
        MovimientosFinancieros m = repository.findById(id).orElseThrow(() -> new RuntimeException("Movimiento no encontrado"));
        updateEntity(m, dto);
        repository.save(m);
        return MovimientosFinancierosMapper.toDTO(m);
    }

    private void updateEntity(MovimientosFinancieros m, MovimientosFinancierosRequestDTO dto){
        m.setFecha(dto.getFecha());
        m.setTipo(dto.getTipo());
        m.setCategoria(dto.getCategoria());
        m.setDescripcion(dto.getDescripcion());
        m.setMonto(dto.getMonto());
        m.setFuente(dto.getFuente());
        m.setReferenciaId(dto.getReferenciaId());

        if(dto.getObraId() != null){
            m.setObra(obraRepository.findById(dto.getObraId()).orElse(null));
        }
    }
}