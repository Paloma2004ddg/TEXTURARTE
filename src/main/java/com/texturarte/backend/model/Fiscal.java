package com.texturarte.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Data
@Entity
@Table(name = "fiscales")
public class Fiscal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idFiscal;

    private String nombre;
    private String cargo;
    private String telefono;
    private String estado;

    @OneToMany(mappedBy = "fiscal", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Obra> obras;


}
