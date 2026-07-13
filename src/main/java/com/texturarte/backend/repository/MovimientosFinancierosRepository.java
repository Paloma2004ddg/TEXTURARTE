package com.texturarte.backend.repository;

import com.texturarte.backend.model.MovimientosFinancieros;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovimientosFinancierosRepository extends JpaRepository<MovimientosFinancieros, Long> {
}