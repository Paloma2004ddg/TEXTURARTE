package com.texturarte.backend.controller;

import com.texturarte.backend.dto.CompraRequestDTO;
import com.texturarte.backend.dto.CompraResponseDTO;
import com.texturarte.backend.service.CompraService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compras")
@CrossOrigin("*")
public class CompraController {

    @Autowired private CompraService service;

    @GetMapping
    public List<CompraResponseDTO> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public CompraResponseDTO getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public CompraResponseDTO create(@RequestBody CompraRequestDTO dto) { return service.save(dto); }

    // No PUT / No DELETE (por regla tuya)
}
