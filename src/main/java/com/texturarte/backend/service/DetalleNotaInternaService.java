package com.texturarte.backend.service;

import com.texturarte.backend.model.DetalleNotaInterna;

import java.util.List;

public interface DetalleNotaInternaService {

    List<DetalleNotaInterna> findAll();

    List<DetalleNotaInterna> findByNotaId(Long idNota);

    DetalleNotaInterna save(DetalleNotaInterna detalle);

    void delete(Long id);
}
