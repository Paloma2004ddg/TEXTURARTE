package com.texturarte.backend.controller;

import com.texturarte.backend.dto.MovimientoHerramientaRequestDTO;
import com.texturarte.backend.service.MovimientoHerramientaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/movimientos-herramientas")
@CrossOrigin("*")
public class MovimientoHerramientaController {

    @Autowired
    private MovimientoHerramientaService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody MovimientoHerramientaRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody MovimientoHerramientaRequestDTO dto) {
        return service.update(id, dto);
    }
}
