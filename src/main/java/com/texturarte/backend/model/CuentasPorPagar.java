package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;
import java.util.List;

@Data
@Entity
@Table(name = "cuentas_por_pagar")
public class CuentasPorPagar {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCxp;

    @ManyToOne
    @JoinColumn(name = "proveedor_id")
    private Proveedor proveedor;

    @Temporal(TemporalType.DATE)
    private Date fechaCreacion;

    private Double montoTotal;
    private String estado;

    @OneToMany(mappedBy = "cxp", cascade = CascadeType.ALL)
    private List<PagosCXP> pagos;
}