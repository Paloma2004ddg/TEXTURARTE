package com.texturarte.backend.service;

import com.texturarte.backend.dto.LoginRequestDTO;
import com.texturarte.backend.dto.LoginResponseDTO;

public interface AuthService {
    LoginResponseDTO login(LoginRequestDTO dto);
}
