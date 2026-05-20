package backend.project.servicesimpl;

import backend.project.entities.Employee;
import backend.project.entities.User;
import backend.project.exceptions.IncompleteDataException;
import backend.project.exceptions.KeyRepeatedDataException;
import backend.project.exceptions.ResourceNotFoundException;
import backend.project.repositories.EmployeeRepository;
import backend.project.repositories.UserRepository;
import backend.project.services.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    EmployeeRepository entitieRepository;

    @Autowired
    UserRepository entitie1Repository;

    @Override
    public List<Employee> listAll() {
        List<Employee> listobjects = entitieRepository.findAll();
        for (Employee obj : listobjects) {
            obj.setIncidences(null);
        }
        return listobjects;
    }

    @Override
    public List<Employee> listByVar(String atributo) {
        List<Employee> objects = entitieRepository.findAll();
        List<Employee> filteredList = new ArrayList<>();

        for (Employee object : objects) {
            if (object.getName().equalsIgnoreCase(atributo)) {
                filteredList.add(object);
            }
        }
        return filteredList;
    }

    @Override
    public Employee save(Employee object) {
        if (object.getName() == null || object.getName().trim().isEmpty()
                || object.getEmail() == null || object.getEmail().trim().isEmpty()
                || object.getArea() == null || object.getArea().trim().isEmpty()
                || object.getUser() == null || object.getUser().getId() == null) {

            throw new IncompleteDataException("Not all the necessary data has been entered to register an object");
        }

        List<Employee> listDuplicated = entitieRepository.findByEmailIgnoreCase(object.getEmail());

        if (listDuplicated.size() > 1 || (listDuplicated.size() == 1 &&
                !listDuplicated.get(0).getId().equals(object.getId()))) {
            throw new KeyRepeatedDataException("Employee email cannot be duplicated");
        }

        User oentitie1 = entitie1Repository.findById(object.getUser().getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        object.setUser(oentitie1);

        return entitieRepository.save(object);
    }

    @Override
    public Employee findById(Long id) {
        Employee objetofound = entitieRepository.findById(id).orElse(null);
        if (objetofound == null) {
            throw new ResourceNotFoundException("There are no object with the id: " + id);
        }
        return objetofound;
    }

    @Override
    public void delete(Long id) {
        Employee objeto = entitieRepository.findById(id).orElse(null);
        if (objeto == null) {
            throw new ResourceNotFoundException("object with id: " + id + " not found");
        }
        entitieRepository.deleteById(id);
    }
}