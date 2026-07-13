package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "detalle_notas_internas")
public class DetalleNotaInterna {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idDetalleNota;

    @ManyToOne
    @JoinColumn(name = "nota_id")
    private NotaInterna nota;

    @ManyToOne
    @JoinColumn(name = "material_id")
    private Material material;

    @ManyToOne
    @JoinColumn(name = "herramienta_id")
    private Herramienta herramienta;

    @ManyToOne
    @JoinColumn(name = "herramienta_personal_id")
    private HerramientaPersonal herramientaPersonal;

    private Double cantidad;
}
