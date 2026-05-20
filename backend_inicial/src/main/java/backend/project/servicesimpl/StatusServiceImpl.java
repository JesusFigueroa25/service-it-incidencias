package backend.project.servicesimpl;

import backend.project.entities.Status;
import backend.project.exceptions.IncompleteDataException;
import backend.project.exceptions.KeyRepeatedDataException;
import backend.project.exceptions.ResourceNotFoundException;
import backend.project.repositories.StatusRepository;
import backend.project.services.StatusService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StatusServiceImpl implements StatusService {

    @Autowired
    StatusRepository entitieRepository;

    @Override
    public List<Status> listAll() {
        List<Status> listobjects = entitieRepository.findAll();
        for (Status obj : listobjects) {
            obj.setIncidences(null);
        }
        return listobjects;
    }

    @Override
    public List<Status> listByVar(String atributo) {
        List<Status> objects = entitieRepository.findAll();
        List<Status> filteredList = new ArrayList<>();

        for (Status object : objects) {
            if (object.getName().equalsIgnoreCase(atributo)) {
                filteredList.add(object);
            }
        }

        return filteredList;
    }

    @Override
    public Status save(Status object) {
        if (object.getName() == null || object.getName().trim().isEmpty()
                || object.getDescription() == null || object.getDescription().trim().isEmpty()) {
            throw new IncompleteDataException("Not all the necessary data has been entered to register an object");
        }

        List<Status> listDuplicated = entitieRepository.findByNameIgnoreCase(object.getName());

        if (listDuplicated.size() > 1 || (listDuplicated.size() == 1 &&
                !listDuplicated.get(0).getId().equals(object.getId()))) {
            throw new KeyRepeatedDataException("Status name cannot be duplicated");
        }

        return entitieRepository.save(object);
    }

    @Override
    public Status findById(Long id) {
        Status objetofound = entitieRepository.findById(id).orElse(null);
        if (objetofound == null) {
            throw new ResourceNotFoundException("There are no object with the id: " + id);
        }
        return objetofound;
    }

    @Override
    public void delete(Long id) {
        Status objeto = entitieRepository.findById(id).orElse(null);
        if (objeto == null) {
            throw new ResourceNotFoundException("object with id: " + id + " not found");
        }
        entitieRepository.deleteById(id);
    }
}