// 📌 1️⃣ Entity — PagoContratista.java
package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "pagos_contratistas")
public class PagoContratista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPago;

    @ManyToOne
    @JoinColumn(name = "contratista_id")
    private Contratista contratista;

    private String periodo;
    private Double totalProduccion;
    private Double totalDescuentos;
    private Double totalAPagar;
}
