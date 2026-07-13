package com.texturarte.backend.repository;

import com.texturarte.backend.model.PagoFactura;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PagoFacturaRepository extends JpaRepository<PagoFactura, Long>{
        }