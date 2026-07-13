package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "uso_materiales")
public class UsoMaterial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_uso_material")
    private Long idUsoMaterial;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    @ManyToOne
    @JoinColumn(name = "material_id")
    private Material material;

    @Column(name = "cantidad_usada")
    private BigDecimal cantidadUsada;

    private LocalDate fecha;
}
