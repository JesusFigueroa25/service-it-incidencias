package backend.project.services;
import backend.project.entities.Technical;

import java.util.List;

public interface TechnicalService {
    List<Technical> listAll();
    List<Technical> listByVar(String atributo);
    Technical save(Technical technical);
    Technical findById(Long id);
    void delete(Long id);
}
