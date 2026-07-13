package com.texturarte.backend.repository;

import com.texturarte.backend.model.Contratista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContratistaRepository extends JpaRepository<Contratista, Long> {

    // VALIDACIONES OPCIONALES:

    boolean existsByCedula(String cedula);

    boolean existsByRuc(String ruc);

    boolean existsByNombreIgnoreCase(String nombre);

}
