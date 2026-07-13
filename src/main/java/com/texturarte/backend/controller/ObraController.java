package com.texturarte.backend.controller;

import com.texturarte.backend.dto.ObraRequestDTO;
import com.texturarte.backend.dto.ObraResponseDTO;
import com.texturarte.backend.service.ObraService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/obras")
@CrossOrigin("*")
public class ObraController {

    @Autowired
    private ObraService service;

    @GetMapping
    public List<ObraResponseDTO> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ObraResponseDTO getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ObraResponseDTO create(@RequestBody ObraRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public ObraResponseDTO update(@PathVariable Long id, @RequestBody ObraRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void disable(@PathVariable Long id) {
        service.disable(id);
    }
}
