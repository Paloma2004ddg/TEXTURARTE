package com.texturarte.backend.service;

import com.texturarte.backend.dto.EtapaPinturaRequest;
import com.texturarte.backend.dto.EtapaPinturaResponse;

import java.util.List;

public interface EtapaPinturaService {

    EtapaPinturaResponse save(EtapaPinturaRequest request);

    EtapaPinturaResponse update(Long id, EtapaPinturaRequest request);

    void delete(Long id);

    EtapaPinturaResponse findById(Long id);

    List<EtapaPinturaResponse> findAll();

    List<EtapaPinturaResponse> findByObra(Long obraId);
}
