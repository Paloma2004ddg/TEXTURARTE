package com.texturarte.backend.repository;

import com.texturarte.backend.model.Proveedor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProveedorRepository extends JpaRepository<Proveedor, Long> {

    // Para validar duplicados (alta y edición)
    Optional<Proveedor> findByNombreIgnoreCaseOrRucIgnoreCase(String nombre, String ruc);
}
