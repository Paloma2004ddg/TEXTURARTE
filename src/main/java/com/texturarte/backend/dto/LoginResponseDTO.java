package com.texturarte.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginResponseDTO {
    private Long idUsuario;
    private String nombreUsuario;
}
