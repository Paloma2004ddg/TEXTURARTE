package com.texturarte.backend.dto;
import lombok.Data;
import java.util.Date;
import java.util.List;

@Data
public class FacturaResponseDTO {
    private Long idFactura;
    private String obraNombre;
    private Date fecha;
    private Double montoTotal;
    private String estado;
    private String numeroFactura;
    private String observacion;
    private List<PagoFacturaResponseDTO> pagos;

}
