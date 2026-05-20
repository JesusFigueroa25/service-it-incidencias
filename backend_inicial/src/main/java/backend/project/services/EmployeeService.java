package backend.project.services;
import backend.project.entities.Employee;

import java.util.List;

public interface EmployeeService {
    List<Employee> listAll();
    List<Employee> listByVar(String atributo);
    Employee save(Employee employee);
    Employee findById(Long id);
    void delete(Long id);
}
