// 7️⃣ Controller — ProduccionController.java
package com.texturarte.backend.controller;

import com.texturarte.backend.dto.ProduccionRequestDTO;
import com.texturarte.backend.service.ProduccionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/produccion")
@CrossOrigin("*")
public class ProduccionController {

    @Autowired
    private ProduccionService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody ProduccionRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody ProduccionRequestDTO dto) {
        return service.update(id, dto);
    }
}
