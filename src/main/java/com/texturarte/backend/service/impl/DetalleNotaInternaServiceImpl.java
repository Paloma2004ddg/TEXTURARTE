package com.texturarte.backend.service.impl;

import com.texturarte.backend.model.DetalleNotaInterna;
import com.texturarte.backend.repository.DetalleNotaInternaRepository;
import com.texturarte.backend.service.DetalleNotaInternaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DetalleNotaInternaServiceImpl implements DetalleNotaInternaService {

    @Autowired
    private DetalleNotaInternaRepository repo;

    @Override
    public List<DetalleNotaInterna> findAll() {
        return repo.findAll();
    }

    @Override
    public List<DetalleNotaInterna> findByNotaId(Long idNota) {
        return repo.findByNotaIdNota(idNota);
    }

    @Override
    public DetalleNotaInterna save(DetalleNotaInterna d) {
        return repo.save(d);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}

