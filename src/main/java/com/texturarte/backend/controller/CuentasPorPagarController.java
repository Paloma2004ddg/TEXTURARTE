package com.texturarte.backend.controller;

import com.texturarte.backend.dto.CuentasPorPagarRequestDTO;
import com.texturarte.backend.service.CuentasPorPagarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cuentas-por-pagar")
@CrossOrigin("*")
public class CuentasPorPagarController {

    @Autowired
    private CuentasPorPagarService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody CuentasPorPagarRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody CuentasPorPagarRequestDTO dto) {
        return service.update(id, dto);
    }
}
