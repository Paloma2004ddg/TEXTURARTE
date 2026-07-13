// 📌 2️⃣ Repository — PagoContratistaRepository.java
package com.texturarte.backend.repository;

import com.texturarte.backend.model.PagoContratista;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PagoContratistaRepository extends JpaRepository<PagoContratista, Long> {
}
