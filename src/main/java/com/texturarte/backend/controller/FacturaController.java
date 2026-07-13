package com.texturarte.backend.controller;

import com.texturarte.backend.dto.FacturaRequestDTO;
import com.texturarte.backend.service.FacturaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/facturas")
@CrossOrigin("*")
public class FacturaController {

    @Autowired
    private FacturaService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody FacturaRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody FacturaRequestDTO dto) {
        return service.update(id, dto);
    }
}
