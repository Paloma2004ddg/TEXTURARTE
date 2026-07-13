package com.texturarte.backend.service;

import com.texturarte.backend.model.Chofer;
import java.util.List;

public interface ChoferService {

    List<Chofer> findAll();

    Chofer findById(Long id);

    Chofer save(Chofer chofer);

    void delete(Long id);
}
