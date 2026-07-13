package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Data
@Entity
@Table(name = "pagos_cxp")
public class PagosCXP {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPagoCxp;

    @ManyToOne
    @JoinColumn(name = "cxp_id")
    private CuentasPorPagar cxp;

    @Temporal(TemporalType.DATE)
    private Date fecha;

    private Double monto;
}