package com.texturarte.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;

@Data
@Entity
@Table(name = "notas_internas")
public class NotaInterna {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idNota;

    @ManyToOne
    @JoinColumn(name = "chofer_id")
    private Chofer chofer;

    @ManyToOne
    @JoinColumn(name = "obra_origen_id")
    private Obra obraOrigen;

    @ManyToOne
    @JoinColumn(name = "obra_destino_id")
    private Obra obraDestino;

    private Integer receptorId;

    private Date fecha;
}
