package com.texturarte.backend.service;

import com.texturarte.backend.dto.AvanceObraRequest;
import com.texturarte.backend.dto.AvanceObraResponse;

import java.util.List;

public interface AvanceObraService {

    AvanceObraResponse save(AvanceObraRequest request);

    AvanceObraResponse update(Long id, AvanceObraRequest request);

    void delete(Long id);

    AvanceObraResponse findById(Long id);

    List<AvanceObraResponse> findAll();

    List<AvanceObraResponse> findByObra(Long obraId);
}
