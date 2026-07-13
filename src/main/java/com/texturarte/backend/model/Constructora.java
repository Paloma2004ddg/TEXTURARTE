package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "constructoras")
public class Constructora {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String nombre;

    @Column(nullable = false, unique = true)
    private String ruc;

    private String direccion;

    private String contacto;

    @OneToMany(mappedBy = "constructora", fetch = FetchType.LAZY)
    private java.util.List<Obra> obras;
}
