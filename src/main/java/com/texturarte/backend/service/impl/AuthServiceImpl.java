package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.LoginRequestDTO;
import com.texturarte.backend.dto.LoginResponseDTO;
import com.texturarte.backend.model.Usuario;
import com.texturarte.backend.repository.UsuarioRepository;
import com.texturarte.backend.service.AuthService;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UsuarioRepository repository;

    public AuthServiceImpl(UsuarioRepository repository) {
        this.repository = repository;
    }

    @Override
    public LoginResponseDTO login(LoginRequestDTO dto) {
        Usuario usuario = repository
                .findByUsuarioUsuarioAndClaveUsuarioAndActivoTrue(
                        dto.getUsuario(),
                        dto.getClave()
                )
                .orElseThrow(() ->
                        new RuntimeException("Usuario o contraseña incorrectos")
                );

        return new LoginResponseDTO(
                usuario.getIdUsuario(),
                usuario.getNombreUsuario()
        );
    }
}
