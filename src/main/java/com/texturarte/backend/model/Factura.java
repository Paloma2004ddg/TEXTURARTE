package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;
import java.util.Date;

@Data
@Entity
@Table(name = "facturas")
public class Factura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idFactura;

    @ManyToOne
    @JoinColumn(name = "obra_id")
    private Obra obra;

    @Temporal(TemporalType.DATE)
    private Date fecha;

    private Double montoTotal;
    private String estado;
    private String numeroFactura;
    private String observacion;

    @OneToMany(mappedBy = "factura", cascade = CascadeType.ALL)
    private List<PagoFactura> pagos;
}
