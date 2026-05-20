package backend.project.services;
import backend.project.entities.Status;

import java.util.List;

public interface StatusService {
    List<Status> listAll();
    List<Status> listByVar(String atributo);
    Status save(Status status);
    Status findById(Long id);
    void delete(Long id);
}
