package backend.project.services;
import backend.project.entities.Incidence;

import java.util.List;

public interface IncidenceService {
    List<Incidence> listAll();
    Incidence save(Incidence incidence);
    Incidence findById(Long id);
    void delete(Long id);

    //List<Incidence> listByVar(String atributo);

}
