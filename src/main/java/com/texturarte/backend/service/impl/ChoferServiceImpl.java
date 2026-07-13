package com.texturarte.backend.service.impl;

import com.texturarte.backend.model.Chofer;
import com.texturarte.backend.repository.ChoferRepository;
import com.texturarte.backend.service.ChoferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChoferServiceImpl implements ChoferService {

    @Autowired
    private ChoferRepository repository;

    @Override
    public List<Chofer> findAll() {
        return repository.findAll();
    }

    @Override
    public Chofer findById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Chofer save(Chofer chofer) {
        return repository.save(chofer);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }
}