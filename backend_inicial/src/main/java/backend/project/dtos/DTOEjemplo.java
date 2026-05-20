package backend.project.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.apache.poi.hpsf.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DTOEjemplo {
    private Long id;

    private String varchar;
    private Boolean estado;
    private Long numero;
    private Integer entero;
}
