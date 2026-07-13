package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Data
@Entity
@Table(name = "movimientos_financieros")
public class MovimientosFinancieros {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idMovimiento;

    @Temporal(TemporalType.DATE)
    private Date fecha;

    private String tipo;
    private String categoria;
    private String descripcion;
    private Double monto;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    private String fuente;
    private Long referenciaId;
}