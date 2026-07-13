package com.texturarte.backend.repository;

import com.texturarte.backend.model.Produccion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProduccionRepository extends JpaRepository<Produccion, Long> {
}
