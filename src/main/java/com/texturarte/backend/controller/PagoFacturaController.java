package com.texturarte.backend.controller;

import com.texturarte.backend.dto.PagoFacturaRequestDTO;
import com.texturarte.backend.service.PagoFacturaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pagos-facturas")
@CrossOrigin("*")
public class PagoFacturaController {

    @Autowired
    private PagoFacturaService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody PagoFacturaRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody PagoFacturaRequestDTO dto) {
        return service.update(id,dto);
}
}