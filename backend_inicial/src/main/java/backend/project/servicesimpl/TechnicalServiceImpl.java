package backend.project.servicesimpl;

import backend.project.entities.Technical;
import backend.project.exceptions.IncompleteDataException;
import backend.project.exceptions.KeyRepeatedDataException;
import backend.project.exceptions.ResourceNotFoundException;
import backend.project.repositories.TechnicalRepository;
import backend.project.services.TechnicalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TechnicalServiceImpl implements TechnicalService {

    @Autowired
    TechnicalRepository entidadRepository;

    @Override
    public List<Technical> listAll() {
        List<Technical> listobjects = entidadRepository.findAll();
        for (Technical obj : listobjects) {
            obj.setIncidences(null);
        }
        return listobjects;
    }

    @Override
    public List<Technical> listByVar(String atributo) {
        List<Technical> objects = entidadRepository.findAll();
        List<Technical> filteredList = new ArrayList<>();

        for (Technical object : objects) {
            if (object.getName().equalsIgnoreCase(atributo)) {
                filteredList.add(object);
            }
        }

        return filteredList;
    }

    @Override
    public Technical save(Technical object) {
        if (object.getName() == null || object.getName().trim().isEmpty()
                || object.getEspeciality() == null || object.getEspeciality().trim().isEmpty()) {
            throw new IncompleteDataException("Not all the necessary data has been entered to register an object");
        }

        List<Technical> listDuplicated = entidadRepository.findByNameIgnoreCase(object.getName());

        if (listDuplicated.size() > 1 || (listDuplicated.size() == 1 &&
                !listDuplicated.get(0).getId().equals(object.getId()))) {
            throw new KeyRepeatedDataException("Technical name cannot be duplicated");
        }

        return entidadRepository.save(object);
    }

    @Override
    public Technical findById(Long id) {
        Technical objetofound = entidadRepository.findById(id).orElse(null);
        if (objetofound == null) {
            throw new ResourceNotFoundException("There are no object with the id: " + id);
        }
        return objetofound;
    }

    @Override
    public void delete(Long id) {
        Technical objeto = entidadRepository.findById(id).orElse(null);
        if (objeto == null) {
            throw new ResourceNotFoundException("object with id: " + id + " not found");
        }
        entidadRepository.deleteById(id);
    }
}