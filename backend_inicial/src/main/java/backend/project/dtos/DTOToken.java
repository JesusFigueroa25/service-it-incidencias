package backend.project.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DTOToken {
    String jwtToken; //Token
    Long id; //Id del User
    String authorities; //Rol
}
