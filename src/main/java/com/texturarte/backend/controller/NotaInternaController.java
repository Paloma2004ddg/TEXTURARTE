package com.texturarte.backend.controller;

import com.texturarte.backend.dto.NotaInternaRequest;
import com.texturarte.backend.dto.NotaInternaResponse;
import com.texturarte.backend.mapper.NotaInternaMapper;
import com.texturarte.backend.model.*;
import com.texturarte.backend.repository.ChoferRepository;
import com.texturarte.backend.repository.ObraRepository;
import com.texturarte.backend.service.NotaInternaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/notas-internas")
@CrossOrigin("*")
public class NotaInternaController {

    @Autowired
    private NotaInternaService service;

    @Autowired
    private ObraRepository obraRepository;

    @Autowired
    private ChoferRepository choferRepository;

    @GetMapping
    public List<NotaInternaResponse> getAll() {
        return service.findAll()
                .stream()
                .map(NotaInternaMapper::toResponse)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public NotaInternaResponse getById(@PathVariable Long id) {
        return NotaInternaMapper.toResponse(service.findById(id));
    }

    @PostMapping
    public NotaInternaResponse create(@RequestBody NotaInternaRequest dto) {

        Chofer chofer = choferRepository
                .findById(dto.getChoferId())
                .orElse(null);

        Obra origen = obraRepository
                .findById(dto.getObraOrigenId())
                .orElse(null);

        Obra destino = obraRepository
                .findById(dto.getObraDestinoId())
                .orElse(null);

        NotaInterna nota = NotaInternaMapper.toEntity(dto, chofer, origen, destino);
        return NotaInternaMapper.toResponse(service.save(nota));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
