package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.Date;

@Data
@Entity
@Table(name = "pagos_facturas")
public class PagoFactura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPagoFactura;

    @ManyToOne
    @JoinColumn(name = "factura_id")
    private Factura factura;

    @Temporal(TemporalType.DATE)
    private Date fecha;

    private Double montoPagado;
    private Double saldoRestante;
}
