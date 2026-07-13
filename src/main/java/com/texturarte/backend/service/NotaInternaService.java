// Servicio Interface — NotaInternaService.java
package com.texturarte.backend.service;

import com.texturarte.backend.model.NotaInterna;

import java.util.List;

public interface NotaInternaService {

    List<NotaInterna> findAll();

    NotaInterna findById(Long id);

    NotaInterna save(NotaInterna nota);

    void delete(Long id);
}
