package backend.project.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DTOUser {
    private Long id; //Id de Usuario

    private String userName; //Nombre de Usuario
    private String password; //Contraseña
    private String type; //Rol
}
