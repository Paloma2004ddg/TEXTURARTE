package com.texturarte.backend.controller;

import com.texturarte.backend.dto.PagosCXPRequestDTO;
import com.texturarte.backend.service.PagosCXPService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pagos-cxp")
@CrossOrigin("*")
public class PagosCXPController {

    @Autowired
    private PagosCXPService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody PagosCXPRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody PagosCXPRequestDTO dto) {
        return service.update(id, dto);
    }
}