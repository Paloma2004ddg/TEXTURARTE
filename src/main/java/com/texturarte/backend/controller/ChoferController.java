package com.texturarte.backend.controller;

import com.texturarte.backend.model.Chofer;
import com.texturarte.backend.service.ChoferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/choferes")
@CrossOrigin("*")
public class ChoferController {

    @Autowired
    private ChoferService service;

    @GetMapping
    public List<Chofer> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Chofer getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Chofer save(@RequestBody Chofer chofer) {
        return service.save(chofer);
    }

    @PutMapping("/{id}")
    public Chofer update(@PathVariable Long id, @RequestBody Chofer chofer) {
        chofer.setIdChofer(id);
        return service.save(chofer);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}

