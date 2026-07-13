package com.texturarte.backend.service.impl;

import com.texturarte.backend.model.Contratista;
import com.texturarte.backend.repository.ContratistaRepository;
import com.texturarte.backend.service.ContratistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContratistaServiceImpl implements ContratistaService {

    @Autowired
    private ContratistaRepository repository;

    @Override
    public List<Contratista> findAll() {
        return repository.findAll();
    }

    @Override
    public Contratista findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contratista no encontrado"));
    }

    @Override
    public Contratista save(Contratista c) {
        return repository.save(c);
    }

    @Override
    public Contratista update(Long id, Contratista data) {
        Contratista c = findById(id);
        c.setNombre(data.getNombre());
        c.setCedula(data.getCedula());
        c.setTelefono(data.getTelefono());
        c.setRuc(data.getRuc());
        c.setEspecialidad(data.getEspecialidad());
        c.setActivo(data.getActivo());
        return repository.save(c);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }
}

