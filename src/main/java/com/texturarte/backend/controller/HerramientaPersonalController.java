package com.texturarte.backend.controller;

import com.texturarte.backend.dto.HerramientaPersonalRequestDTO;
import com.texturarte.backend.service.HerramientaPersonalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/herramientasPersonales")
@CrossOrigin("*")
public class HerramientaPersonalController {

    @Autowired
    private HerramientaPersonalService service;

    @GetMapping
    public Object getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Object getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Object create(@RequestBody HerramientaPersonalRequestDTO dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody HerramientaPersonalRequestDTO dto) {
        return service.update(id, dto);
    }
}
