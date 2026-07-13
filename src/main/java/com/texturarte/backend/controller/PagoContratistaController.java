// 📌 7️⃣ Controller — PagoContratistaController.java
package com.texturarte.backend.controller;

import com.texturarte.backend.dto.PagoContratistaRequestDTO;
import com.texturarte.backend.service.PagoContratistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pagos")
@CrossOrigin("*")
public class PagoContratistaController {

    @Autowired
    private PagoContratistaService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody PagoContratistaRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody PagoContratistaRequestDTO dto) {
        return service.update(id, dto);
    }
}
