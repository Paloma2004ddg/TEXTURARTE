package com.texturarte.backend.controller;

import com.texturarte.backend.dto.MaterialRequestDTO;
import com.texturarte.backend.dto.MaterialResponseDTO;
import com.texturarte.backend.service.MaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/materiales")
@CrossOrigin("*")
public class MaterialController {

    @Autowired private MaterialService service;

    @GetMapping
    public List<MaterialResponseDTO> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public MaterialResponseDTO getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public MaterialResponseDTO create(@RequestBody MaterialRequestDTO dto) { return service.save(dto); }

    @PutMapping("/{id}")
    public MaterialResponseDTO update(@PathVariable Long id, @RequestBody MaterialRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
