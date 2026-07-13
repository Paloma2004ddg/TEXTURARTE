package com.texturarte.backend.repository;

import com.texturarte.backend.model.DetalleCompra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface DetalleCompraRepository extends JpaRepository<DetalleCompra, Long> {

    List<DetalleCompra> findByCompra_IdCompra(Long idCompra);
    boolean existsByMaterial_IdMaterial(Long idMaterial);

    @Query("""
        SELECT COALESCE(SUM(d.cantidad), 0)
        FROM DetalleCompra d
        WHERE d.material.idMaterial = :materialId
    """)
    BigDecimal sumCantidadCompradaByMaterial(@Param("materialId") Long materialId);
}

