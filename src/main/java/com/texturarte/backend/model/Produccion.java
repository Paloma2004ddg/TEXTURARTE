// 📌 1️⃣ Entity — Produccion.java
package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
@Table(name = "produccion")
public class Produccion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProduccion;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    @Column(nullable = false)
    private LocalDate fecha;

    private Double metrosCuadrados;
    private String tipoTrabajo;
    private Double porcentajeAvance;

    private Boolean certificado = false;
    private Double montoCertificado;
}
