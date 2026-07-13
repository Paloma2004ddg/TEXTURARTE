package com.texturarte.backend.controller;

import com.texturarte.backend.dto.GastosOperativosRequestDTO;
import com.texturarte.backend.service.GastosOperativosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gastos-operativos")
@CrossOrigin("*")
public class GastosOperativosController {

    @Autowired
    private GastosOperativosService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody GastosOperativosRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody GastosOperativosRequestDTO dto) {
        return service.update(id, dto);
    }
}