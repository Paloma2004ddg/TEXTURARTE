package com.texturarte.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Data
@Entity
@Table(name = "contratistas")
public class Contratista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idContratista;

    private String nombre;
    private String cedula;
    private String telefono;
    private String ruc;
    private String especialidad;
    private Boolean activo;
}
