package com.texturarte.backend.controller;

import com.texturarte.backend.dto.AvanceObraRequest;
import com.texturarte.backend.dto.AvanceObraResponse;
import com.texturarte.backend.service.AvanceObraService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/avances")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AvanceObraController {

    private final AvanceObraService service;

    @GetMapping("/list")
    public ResponseEntity<List<AvanceObraResponse>> list() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/obra/{obraId}")
    public ResponseEntity<List<AvanceObraResponse>> byObra(@PathVariable Long obraId) {
        return ResponseEntity.ok(service.findByObra(obraId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AvanceObraResponse> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<AvanceObraResponse> create(@RequestBody AvanceObraRequest req) {
        return ResponseEntity.status(201).body(service.save(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AvanceObraResponse> update(@PathVariable Long id,
                                                     @RequestBody AvanceObraRequest req) {
        return ResponseEntity.ok(service.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
