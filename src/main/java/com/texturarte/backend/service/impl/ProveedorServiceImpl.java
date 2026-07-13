package com.texturarte.backend.service.impl;

import com.texturarte.backend.dto.ProveedorRequestDTO;
import com.texturarte.backend.dto.ProveedorResponseDTO;
import com.texturarte.backend.mapper.ProveedorMapper;
import com.texturarte.backend.model.Proveedor;
import com.texturarte.backend.repository.ProveedorRepository;
import com.texturarte.backend.service.ProveedorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ProveedorServiceImpl implements ProveedorService {

    @Autowired
    private ProveedorRepository repository;

    @Override
    public List<ProveedorResponseDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(ProveedorMapper::toDTO)
                .toList();
    }

    @Override
    public ProveedorResponseDTO findById(Long id) {
        Proveedor p = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Proveedor no encontrado"
                ));

        return ProveedorMapper.toDTO(p);
    }

    @Override
    public ProveedorResponseDTO create(ProveedorRequestDTO dto) {

        // Validar duplicados por nombre o RUC
        repository.findByNombreIgnoreCaseOrRucIgnoreCase(dto.getNombre(), dto.getRuc())
                .ifPresent(existing -> {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Ya existe un proveedor con ese nombre o RUC"
                    );
                });

        Proveedor p = new Proveedor();
        p.setNombre(dto.getNombre());
        p.setRuc(dto.getRuc());
        p.setTelefono(dto.getTelefono());

        repository.save(p);

        return ProveedorMapper.toDTO(p);
    }

    @Override
    public ProveedorResponseDTO update(Long id, ProveedorRequestDTO dto) {
        Proveedor p = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Proveedor no encontrado"
                ));

        // Validar duplicados por nombre o RUC, excluyendo el mismo id
        repository.findByNombreIgnoreCaseOrRucIgnoreCase(dto.getNombre(), dto.getRuc())
                .ifPresent(existing -> {
                    if (!existing.getIdProveedor().equals(id)) {
                        throw new ResponseStatusException(
                                HttpStatus.BAD_REQUEST,
                                "Ya existe otro proveedor con ese nombre o RUC"
                        );
                    }
                });

        p.setNombre(dto.getNombre());
        p.setRuc(dto.getRuc());
        p.setTelefono(dto.getTelefono());

        repository.save(p);

        return ProveedorMapper.toDTO(p);
    }

    @Override
    public void delete(Long id) {
        Proveedor p = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Proveedor no encontrado"
                ));

        repository.delete(p);
    }
}
