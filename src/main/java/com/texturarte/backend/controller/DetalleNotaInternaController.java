package com.texturarte.backend.controller;

import com.texturarte.backend.dto.DetalleNotaInternaRequestDTO;
import com.texturarte.backend.dto.DetalleNotaInternaResponseDTO;
import com.texturarte.backend.mapper.DetalleNotaInternaMapper;
import com.texturarte.backend.model.*;
import com.texturarte.backend.repository.*;
import com.texturarte.backend.service.DetalleNotaInternaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/detalles-notas")
@CrossOrigin("*")
public class DetalleNotaInternaController {

    @Autowired
    private DetalleNotaInternaService service;

    @Autowired
    private NotaInternaRepository notaRepository;
    @Autowired
    private MaterialRepository materialRepository;
    @Autowired
    private HerramientaRepository herramientaRepository;
    @Autowired
    private HerramientaPersonalRepository herramientaPersonalRepository;

    @GetMapping
    public List<DetalleNotaInternaResponseDTO> getAll() {
        return service.findAll()
                .stream()
                .map(DetalleNotaInternaMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/nota/{idNota}")
    public List<DetalleNotaInternaResponseDTO> getByNota(@PathVariable Long idNota) {
        return service.findByNotaId(idNota)
                .stream()
                .map(DetalleNotaInternaMapper::toDTO)
                .collect(Collectors.toList());
    }

    @PostMapping
    public DetalleNotaInternaResponseDTO create(
            @RequestBody DetalleNotaInternaRequestDTO dto) {

        DetalleNotaInterna d = new DetalleNotaInterna();

        d.setNota(notaRepository.findById(dto.getNotaId()).orElse(null));
        d.setMaterial(materialRepository.findById(dto.getMaterialId()).orElse(null));
        d.setHerramienta(herramientaRepository.findById(dto.getHerramientaId()).orElse(null));
        d.setHerramientaPersonal(
                herramientaPersonalRepository
                        .findById(dto.getHerramientaPersonalId())
                        .orElse(null)
        );
        d.setCantidad(dto.getCantidad());

        return DetalleNotaInternaMapper.toDTO(service.save(d));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
