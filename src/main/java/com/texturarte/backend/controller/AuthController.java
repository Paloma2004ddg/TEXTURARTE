package com.texturarte.backend.controller;

import com.texturarte.backend.dto.LoginRequestDTO;
import com.texturarte.backend.dto.LoginResponseDTO;
import com.texturarte.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(
            @RequestBody LoginRequestDTO dto
    ) {
        return ResponseEntity.ok(service.login(dto));
    }
}
