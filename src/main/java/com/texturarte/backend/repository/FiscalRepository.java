package com.texturarte.backend.repository;

import com.texturarte.backend.model.Fiscal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface FiscalRepository extends JpaRepository<Fiscal, Long> {

    // Para validar duplicados (nombre único)
    Optional<Fiscal> findByNombreIgnoreCase(String nombre);

    boolean existsByNombreIgnoreCase(String nombre);

    boolean existsByNombreIgnoreCaseAndIdFiscalNot(String nombre, Long idFiscal);

    // Búsqueda por texto: nombre, cargo, teléfono, estado
    @Query("""
            SELECT f FROM Fiscal f
            WHERE 
                LOWER(f.nombre) LIKE LOWER(CONCAT('%', :texto, '%'))
                OR LOWER(f.cargo) LIKE LOWER(CONCAT('%', :texto, '%'))
                OR LOWER(f.telefono) LIKE LOWER(CONCAT('%', :texto, '%'))
                OR LOWER(f.estado) LIKE LOWER(CONCAT('%', :texto, '%'))
            """)
    List<Fiscal> searchByTexto(@Param("texto") String texto);
}
