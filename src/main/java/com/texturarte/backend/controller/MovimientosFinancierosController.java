package com.texturarte.backend.controller;

import com.texturarte.backend.dto.MovimientosFinancierosRequestDTO;
import com.texturarte.backend.service.MovimientosFinancierosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/movimientos-financieros")
@CrossOrigin("*")
public class MovimientosFinancierosController {

    @Autowired
    private MovimientosFinancierosService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody MovimientosFinancierosRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody MovimientosFinancierosRequestDTO dto) {
        return service.update(id, dto);
    }
}