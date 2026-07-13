package com.texturarte.backend.controller;

import com.texturarte.backend.dto.ProveedorRequestDTO;
import com.texturarte.backend.dto.ProveedorResponseDTO;
import com.texturarte.backend.service.ProveedorService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proveedores")
@CrossOrigin("*")
public class ProveedorController {

    @Autowired
    private ProveedorService service;

    @GetMapping
    public List<ProveedorResponseDTO> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ProveedorResponseDTO getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ProveedorResponseDTO create(@Valid @RequestBody ProveedorRequestDTO dto) {
        return service.create(dto);
    }

    @PutMapping("/{id}")
    public ProveedorResponseDTO update(@PathVariable Long id,
                                       @Valid @RequestBody ProveedorRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
