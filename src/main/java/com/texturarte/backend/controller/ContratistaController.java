package com.texturarte.backend.controller;


import com.texturarte.backend.dto.ContratistaRequestDTO;
import com.texturarte.backend.dto.ContratistaResponseDTO;
import com.texturarte.backend.mapper.ContratistaMapper;
import com.texturarte.backend.model.Contratista;
import com.texturarte.backend.service.ContratistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contratistas")
@CrossOrigin("*")
public class ContratistaController {

    @Autowired
    private ContratistaService service;
    @Autowired
    private ContratistaMapper mapper;

    @GetMapping
    public List<ContratistaResponseDTO> getAll() {
        return service.findAll().stream()
                .map(mapper::toDTO)
                .toList();
    }

    @PostMapping
    public ContratistaResponseDTO create(@RequestBody ContratistaRequestDTO dto) {
        return mapper.toDTO(service.save(mapper.toEntity(dto)));
    }

    @PutMapping("/{id}")
    public ContratistaResponseDTO update(@PathVariable Long id,
                                         @RequestBody ContratistaRequestDTO dto) {

        Contratista c = service.findById(id);
        mapper.updateEntity(c, dto);

        return mapper.toDTO(service.update(id, c));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
