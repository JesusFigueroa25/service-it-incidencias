package backend.project.servicesimpl;

import backend.project.entities.*;
import backend.project.exceptions.IncompleteDataException;
import backend.project.exceptions.KeyRepeatedDataException;
import backend.project.exceptions.ResourceNotFoundException;
import backend.project.repositories.*;
import backend.project.services.IncidenceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidenceServiceImpl implements IncidenceService {

    @Autowired
    IncidenceRepository entitieRepository;

    @Autowired
    CategoryRepository entitie1Repository;

    @Autowired
    TechnicalRepository entitie2Repository;

    @Autowired
    EmployeeRepository entitie3Repository;

    @Autowired
    StatusRepository entitie4Repository;

    @Override
    public List<Incidence> listAll() {
        List<Incidence> listobjects = entitieRepository.findAll();

        for (Incidence obj : listobjects) {
            if (obj.getEmployee() != null) obj.getEmployee().setIncidences(null);
            if (obj.getTechnical() != null) obj.getTechnical().setIncidences(null);
            if (obj.getStatus() != null) obj.getStatus().setIncidences(null);
            if (obj.getCategory() != null) obj.getCategory().setIncidences(null);
        }

        return listobjects;
    }

    @Override
    public Incidence save(Incidence object) {

        if (object.getTitulo() == null || object.getTitulo().trim().isEmpty()
                || object.getDescription() == null || object.getDescription().trim().isEmpty()
                || object.getEmployee() == null || object.getEmployee().getId() == null
                || object.getCategory() == null || object.getCategory().getId() == null
                || object.getTechnical() == null || object.getTechnical().getId() == null
                || object.getStatus() == null || object.getStatus().getId() == null) {

            throw new IncompleteDataException("Not all the necessary data has been entered to register an object");
        }

        List<Incidence> listDuplicated = entitieRepository.findDuplicatedIncidence(
                object.getEmployee().getId(),
                object.getCategory().getId(),
                object.getTitulo()
        );

        if (listDuplicated.size() > 1 || (listDuplicated.size() == 1
                && !listDuplicated.get(0).getId().equals(object.getId()))) {
            throw new KeyRepeatedDataException("Object no puede estar duplicado");
        }

        Employee employee = entitie3Repository.findById(object.getEmployee().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        Category category = entitie1Repository.findById(object.getCategory().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Technical technical = entitie2Repository.findById(object.getTechnical().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Technical not found"));

        Status status = entitie4Repository.findById(object.getStatus().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Status not found"));

        object.setEmployee(employee);
        object.setCategory(category);
        object.setTechnical(technical);
        object.setStatus(status);

        return entitieRepository.save(object);
    }

    @Override
    public Incidence findById(Long id) {
        Incidence objetofound = entitieRepository.findById(id).orElse(null);

        if (objetofound == null) {
            throw new ResourceNotFoundException("There are no object with the id: " + id);
        }

        return objetofound;
    }

    @Override
    public void delete(Long id) {
        Incidence objeto = entitieRepository.findById(id).orElse(null);

        if (objeto == null) {
            throw new ResourceNotFoundException("object with id: " + id + " not found");
        }

        entitieRepository.deleteById(id);
    }
}