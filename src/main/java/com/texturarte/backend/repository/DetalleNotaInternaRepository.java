package com.texturarte.backend.repository;

import com.texturarte.backend.model.DetalleNotaInterna;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DetalleNotaInternaRepository
        extends JpaRepository<DetalleNotaInterna, Long> {

    List<DetalleNotaInterna> findByNotaIdNota(Long idNota);
}
