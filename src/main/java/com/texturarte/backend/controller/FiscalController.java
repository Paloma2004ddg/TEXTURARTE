package com.texturarte.backend.controller;

import com.texturarte.backend.dto.FiscalRequestDTO;
import com.texturarte.backend.dto.FiscalResponseDTO;
import com.texturarte.backend.service.FiscalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fiscales")
@CrossOrigin("*")
public class FiscalController {

    @Autowired
    private FiscalService fiscalService;

    // 🔹 GET /api/fiscales  (listar todos, o filtrar por texto con ?q= )
    @GetMapping
    public List<FiscalResponseDTO> getAll(@RequestParam(value = "q", required = false) String texto) {
        return fiscalService.search(texto);
    }

    // 🔹 GET /api/fiscales/{id}
    @GetMapping("/{id}")
    public FiscalResponseDTO getById(@PathVariable Long id) {
        return fiscalService.findById(id);
    }

    // 🔹 POST /api/fiscales
    @PostMapping
    public FiscalResponseDTO create(@RequestBody FiscalRequestDTO dto) {
        return fiscalService.create(dto);
    }

    // 🔹 PUT /api/fiscales/{id}
    @PutMapping("/{id}")
    public FiscalResponseDTO update(@PathVariable Long id,
                                    @RequestBody FiscalRequestDTO dto) {
        return fiscalService.update(id, dto);
    }

    // 🔹 DELETE /api/fiscales/{id}
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        fiscalService.delete(id);
    }
}
