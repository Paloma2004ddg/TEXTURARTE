package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
@Table(name = "movimientos_herramientas")
public class MovimientoHerramienta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_mov_herramienta")
    private Long idMovHerramienta;

    @ManyToOne
    @JoinColumn(name = "herramienta_id")
    private Herramienta herramienta;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    private Long receptorId;

    private LocalDate fechaSalida;
    private LocalDate fechaRetorno;
}
