package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Data
@Entity
@Table(name = "gastos_operativos")
public class GastosOperativos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idGastoOperativo;

    private String categoria;
    private String descripcion;

    @Temporal(TemporalType.DATE)
    private Date fecha;

    private Double monto;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    @ManyToOne
    @JoinColumn(name = "proveedor_id")
    private Proveedor proveedor;
}