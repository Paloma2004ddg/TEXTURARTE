package com.texturarte.backend.controller;

import com.texturarte.backend.dto.ConstructoraRequestDTO;
import com.texturarte.backend.dto.ConstructoraResponseDTO;
import com.texturarte.backend.service.ConstructoraService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/constructoras")
@CrossOrigin("*")
public class ConstructoraController {

    private final ConstructoraService service;

    public ConstructoraController(ConstructoraService service) {
        this.service = service;
    }

    @GetMapping
    public List<ConstructoraResponseDTO> getAll() {
        return service.findAll();
    }

    @GetMapping("/buscar")
    public List<ConstructoraResponseDTO> search(@RequestParam String filtro) {
        return service.search(filtro);
    }

    @GetMapping("/{id}")
    public ConstructoraResponseDTO getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ConstructoraResponseDTO create(@RequestBody ConstructoraRequestDTO dto) {
        return service.create(dto);
    }

    @PutMapping("/{id}")
    public ConstructoraResponseDTO update(@PathVariable Long id, @RequestBody ConstructoraRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
