package com.texturarte.backend.repository;

import com.texturarte.backend.model.Constructora;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ConstructoraRepository extends JpaRepository<Constructora, Long> {

    Optional<Constructora> findByNombreIgnoreCase(String nombre);
    Optional<Constructora> findByRuc(String ruc);

    // Para la barra de búsqueda
    java.util.List<Constructora> findByNombreContainingIgnoreCaseOrRucContaining(String nombre, String ruc);
}
