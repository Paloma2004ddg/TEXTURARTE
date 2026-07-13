package com.texturarte.backend.controller;

import com.texturarte.backend.dto.UsoMaterialRequestDTO;
import com.texturarte.backend.dto.UsoMaterialResponseDTO;
import com.texturarte.backend.service.UsoMaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/uso-materiales")
@CrossOrigin("*")
public class UsoMaterialController {

    @Autowired private UsoMaterialService service;

    @GetMapping
    public List<UsoMaterialResponseDTO> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public UsoMaterialResponseDTO getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public UsoMaterialResponseDTO create(@RequestBody UsoMaterialRequestDTO dto) { return service.save(dto); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }

    // No PUT (por regla tuya)
}
