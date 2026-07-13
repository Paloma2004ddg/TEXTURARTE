package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.FiscalRequestDTO;
import com.texturarte.backend.dto.FiscalResponseDTO;
import com.texturarte.backend.mapper.FiscalMapper;
import com.texturarte.backend.model.Fiscal;
import com.texturarte.backend.repository.FiscalRepository;
import com.texturarte.backend.service.FiscalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class FiscalServiceImpl implements FiscalService {

    @Autowired
    private FiscalRepository fiscalRepository;

    @Autowired
    private FiscalMapper mapper;

    @Override
    public List<FiscalResponseDTO> findAll() {
        return fiscalRepository.findAll()
                .stream()
                .map(mapper::toResponse)
                .toList();
    }

    @Override
    public FiscalResponseDTO findById(Long id) {
        Fiscal f = fiscalRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Fiscal no encontrado"
                ));
        return mapper.toResponse(f);
    }

    @Override
    public FiscalResponseDTO create(FiscalRequestDTO dto) {

        // ✅ Validar duplicado por nombre (único)
        if (fiscalRepository.existsByNombreIgnoreCase(dto.getNombre())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Ya existe un fiscal con ese nombre"
            );
        }

        Fiscal f = mapper.toEntity(dto);
        Fiscal saved = fiscalRepository.save(f);
        return mapper.toResponse(saved);
    }

    @Override
    public FiscalResponseDTO update(Long id, FiscalRequestDTO dto) {
        Fiscal existente = fiscalRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Fiscal no encontrado"
                ));

        // ✅ Validar duplicado por nombre en OTRO fiscal
        if (fiscalRepository.existsByNombreIgnoreCaseAndIdFiscalNot(dto.getNombre(), id)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Ya existe otro fiscal con ese nombre"
            );
        }

        mapper.updateEntityFromDto(dto, existente);

        Fiscal actualizado = fiscalRepository.save(existente);
        return mapper.toResponse(actualizado);
    }

    @Override
    public void delete(Long id) {
        Fiscal existente = fiscalRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Fiscal no encontrado"
                ));

        // Si más adelante quieres impedir borrar si tiene obras relacionadas,
        // aquí se puede validar existente.getObras()

        fiscalRepository.delete(existente);
    }

    @Override
    public List<FiscalResponseDTO> search(String texto) {
        if (texto == null || texto.isBlank()) {
            return findAll();
        }

        return fiscalRepository.searchByTexto(texto)
                .stream()
                .map(mapper::toResponse)
                .toList();
    }
}
