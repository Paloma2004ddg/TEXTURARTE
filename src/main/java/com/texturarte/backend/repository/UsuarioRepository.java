package com.texturarte.backend.repository;

import com.texturarte.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsuarioUsuarioAndClaveUsuarioAndActivoTrue(
            String usuarioUsuario,
            String claveUsuario
    );
}
