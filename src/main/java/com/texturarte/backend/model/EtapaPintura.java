package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Getter @Setter @Builder
@AllArgsConstructor @NoArgsConstructor
@Entity
@Table(name = "etapas_pintura")
public class EtapaPintura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_etapa")
    private Long id_etapa;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "obra_id", nullable = false)
    private Obra obra;

    @Column(name = "nombre_etapa", nullable = false, length = 150)
    private String nombre_etapa;

    @Column(name = "orden")
    private Integer orden;
}
