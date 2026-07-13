package com.texturarte.backend.repository;

import com.texturarte.backend.model.UsoMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;

public interface UsoMaterialRepository extends JpaRepository<UsoMaterial, Long> {

    boolean existsByMaterial_IdMaterial(Long materialId);

    @Query("select coalesce(sum(u.cantidadUsada), 0) from UsoMaterial u where u.material.idMaterial = :materialId")
    BigDecimal sumCantidadUsadaByMaterial(Long materialId);
}
