package backend.project.controllers;

import backend.project.entities.Category;
import backend.project.entities.Employee;
import backend.project.entities.Incidence;
import backend.project.entities.Status;
import backend.project.entities.Technical;
import backend.project.services.CategoryService;
import backend.project.services.EmployeeService;
import backend.project.services.IncidenceService;
import backend.project.services.StatusService;
import backend.project.services.TechnicalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api")
public class IncidenceController {

    @Autowired
    IncidenceService incidenciaService;
    @Autowired
    EmployeeService employeeService;
    @Autowired
    TechnicalService technicalService;
    @Autowired
    StatusService statusService;
    @Autowired
    CategoryService categoryService;

    @GetMapping("/incidences")
    public ResponseEntity<List<Incidence>> getAll() {
        List<Incidence> listobjects = incidenciaService.listAll();
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }

    @GetMapping("/incidences/{id}")
    public ResponseEntity<Incidence> getById(@PathVariable("id") Long id) {
        Incidence object = incidenciaService.findById(id);
        return new ResponseEntity<>(object, HttpStatus.OK);
    }

    @PostMapping("/incidences")
    public ResponseEntity<Incidence> create(@RequestBody Incidence object) {
        if (object.getCreationDate() == null) {
            object.setCreationDate(new Date());
        }
        if (object.getUpdateDate() == null) {
            object.setUpdateDate(new Date());
        }

        Incidence newobject = incidenciaService.save(object);
        return new ResponseEntity<>(newobject, HttpStatus.CREATED);
    }

    @DeleteMapping("/incidences/{id}")
    public ResponseEntity<HttpStatus> delete(@PathVariable("id") Long id) {
        incidenciaService.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/incidences/{id}")
    public ResponseEntity<Incidence> update(@RequestBody Incidence object,
                                            @PathVariable("id") Long id) {
        Incidence objectfound = incidenciaService.findById(id);

        if (object.getTitulo() != null) {
            objectfound.setTitulo(object.getTitulo());
        }

        if (object.getDescription() != null) {
            objectfound.setDescription(object.getDescription());
        }

        if (object.getEmployee() != null && object.getEmployee().getId() != null) {
            Employee employee = employeeService.findById(object.getEmployee().getId());
            objectfound.setEmployee(employee);
        }

        if (object.getTechnical() != null && object.getTechnical().getId() != null) {
            Technical technical = technicalService.findById(object.getTechnical().getId());
            objectfound.setTechnical(technical);
        }

        if (object.getStatus() != null && object.getStatus().getId() != null) {
            Status status = statusService.findById(object.getStatus().getId());
            objectfound.setStatus(status);
        }

        if (object.getCategory() != null && object.getCategory().getId() != null) {
            Category category = categoryService.findById(object.getCategory().getId());
            objectfound.setCategory(category);
        }

        objectfound.setUpdateDate(new Date());

        Incidence newObject = incidenciaService.save(objectfound);
        return new ResponseEntity<>(newObject, HttpStatus.OK);
    }
}