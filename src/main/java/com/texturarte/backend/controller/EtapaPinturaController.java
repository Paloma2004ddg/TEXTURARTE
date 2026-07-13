package com.texturarte.backend.controller;

import com.texturarte.backend.dto.EtapaPinturaRequest;
import com.texturarte.backend.dto.EtapaPinturaResponse;
import com.texturarte.backend.service.EtapaPinturaService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/etapas")
@RequiredArgsConstructor
public class EtapaPinturaController {

    private final EtapaPinturaService service;

    @GetMapping("/list")
    public ResponseEntity<List<EtapaPinturaResponse>> list() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/obra/{obraId}")
    public ResponseEntity<List<EtapaPinturaResponse>> findByObra(@PathVariable Long obraId) {
        return ResponseEntity.ok(service.findByObra(obraId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EtapaPinturaResponse> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<EtapaPinturaResponse> create(@RequestBody EtapaPinturaRequest request) {
        return ResponseEntity.status(201).body(service.save(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EtapaPinturaResponse> update(@PathVariable Long id,
                                                       @RequestBody EtapaPinturaRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
