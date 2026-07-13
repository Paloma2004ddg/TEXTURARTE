package com.texturarte.backend.controller;

import com.texturarte.backend.dto.DetalleCompraRequestDTO;
import com.texturarte.backend.dto.DetalleCompraResponseDTO;
import com.texturarte.backend.service.DetalleCompraService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compras/{compraId}/detalles")
@CrossOrigin("*")
public class DetalleCompraController {

    private final DetalleCompraService service;

    public DetalleCompraController(DetalleCompraService service) {
        this.service = service;
    }

    @GetMapping
    public List<DetalleCompraResponseDTO> list(@PathVariable Long compraId) {
        return service.findByCompra(compraId);
    }

    @PostMapping
    public DetalleCompraResponseDTO create(
            @PathVariable Long compraId,
            @RequestBody DetalleCompraRequestDTO dto
    ) {
        return service.save(compraId, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
