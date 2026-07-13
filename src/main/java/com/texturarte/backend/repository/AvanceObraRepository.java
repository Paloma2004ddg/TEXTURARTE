package com.texturarte.backend.repository;
import com.texturarte.backend.model.AvanceObra;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface AvanceObraRepository extends
        JpaRepository<AvanceObra, Long> {
    List<AvanceObra> findByObraIdObra(Long obraId);
}