package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Data
@Entity
@Table(name = "obras")
public class Obra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idObra;

    private String nombre;
    private String direccion;

    private String estado;

    private Boolean activo = true;

    @Column(name = "fecha_inicio")
    private java.sql.Date fechaInicio;

    @Column(name = "fecha_fin_estimada")
    private java.sql.Date fechaFinEstimada;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "constructora_id")
    private Constructora constructora;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "fiscal_id")
    private Fiscal fiscal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "contratista_id")
    private Contratista contratista;

    // 🔥 Relación con avances de obra
    @OneToMany(mappedBy = "obra", fetch = FetchType.LAZY)
    private List<AvanceObra> avances;

    // 🔥 Relación con etapas de pintura
    @OneToMany(mappedBy = "obra", fetch = FetchType.LAZY)
    private List<EtapaPintura> etapas;

}
