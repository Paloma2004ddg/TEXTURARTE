package com.texturarte.backend.dto;

import java.sql.Date;

public class NotaInternaResponse {

    private Long idNota;
    private Long choferId;
    private String choferNombre;
    private Long obraOrigenId;
    private Long obraDestinoId;
    private Integer receptorId;
    private Date fecha;

    public Long getIdNota() {
        return idNota;
    }

    public void setIdNota(Long idNota) {
        this.idNota = idNota;
    }

    public Long getChoferId() {
        return choferId;
    }

    public void setChoferId(Long choferId) {
        this.choferId = choferId;
    }

    public String getChoferNombre() {
        return choferNombre;
    }

    public void setChoferNombre(String choferNombre) {
        this.choferNombre = choferNombre;
    }

    public Long getObraOrigenId() {
        return obraOrigenId;
    }

    public void setObraOrigenId(Long obraOrigenId) {
        this.obraOrigenId = obraOrigenId;
    }

    public Long getObraDestinoId() {
        return obraDestinoId;
    }

    public void setObraDestinoId(Long obraDestinoId) {
        this.obraDestinoId = obraDestinoId;
    }

    public Integer getReceptorId() {
        return receptorId;
    }

    public void setReceptorId(Integer receptorId) {
        this.receptorId = receptorId;
    }

    public Date getFecha() {
        return fecha;
    }

    public void setFecha(Date fecha) {
        this.fecha = fecha;
    }
}
