package com.texturarte.backend.service;

import com.texturarte.backend.model.Contratista;
import java.util.List;

public interface ContratistaService {
    List<Contratista> findAll();
    Contratista findById(Long id);
    Contratista save(Contratista c);
    Contratista update(Long id, Contratista c);
    void delete(Long id);
}
