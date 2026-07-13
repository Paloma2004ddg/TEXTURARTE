package com.texturarte.backend.repository;

import com.texturarte.backend.model.EtapaPintura;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EtapaPinturaRepository extends JpaRepository<EtapaPintura, Long> {
    List<EtapaPintura> findByObraIdObra(Long obraId);
}
