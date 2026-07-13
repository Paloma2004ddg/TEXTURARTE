package com.texturarte.backend.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

@Getter @Setter @Builder
@AllArgsConstructor @NoArgsConstructor
@Entity
@Table(name = "avance_obra")
public class AvanceObra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_avance")
    private Long id_avance;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "obra_id", nullable = false)
    private Obra obra;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "fiscal_id", nullable = false)
    private Fiscal fiscal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "etapa_id", nullable = false)
    private EtapaPintura etapa;

    @Column(name = "piso_sector", length = 150)
    private String piso_sector;

    @Column(name = "porcentaje_avance")
    private Double porcentaje_avance;

    @Column(name = "fecha")
    private String fecha;

    @Column(name = "foto")
    private String foto;
}
