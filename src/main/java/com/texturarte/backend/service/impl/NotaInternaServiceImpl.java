// Servicio Implementación — NotaInternaServiceImpl.java
package com.texturarte.backend.service.impl;

import com.texturarte.backend.model.NotaInterna;
import com.texturarte.backend.repository.NotaInternaRepository;
import com.texturarte.backend.service.NotaInternaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotaInternaServiceImpl implements NotaInternaService {

    @Autowired
    private NotaInternaRepository repo;

    @Override
    public List<NotaInterna> findAll() {
        return repo.findAll();
    }

    @Override
    public NotaInterna findById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public NotaInterna save(NotaInterna nota) {
        return repo.save(nota);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
