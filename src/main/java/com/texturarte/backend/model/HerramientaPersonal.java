package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
@Table(name = "herramientas_personales")
public class HerramientaPersonal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idHerramientaPersonal;

    @ManyToOne
    @JoinColumn(name = "contratista_id")
    private Contratista contratista;

    private String descripcion;
    private LocalDate fecha;
    private Double monto;
}
