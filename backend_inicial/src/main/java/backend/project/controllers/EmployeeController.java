package backend.project.controllers;
import backend.project.entities.*;
import backend.project.services.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api")

public class EmployeeController {

    @Autowired
    EmployeeService oTabla2Service;
    @Autowired
    UserService oEntitie1Service;

    @GetMapping("/employees")
    public ResponseEntity<List<Employee>> getAll() {
        List<Employee> listobjects = oTabla2Service.listAll();
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }

    @GetMapping("/employees/{id}")
    public ResponseEntity<Employee> getById(@PathVariable("id") Long id) {
        Employee object = oTabla2Service.findById(id);

        return new ResponseEntity<>(object, HttpStatus.OK);
    }

    @PostMapping("/employees")
    public ResponseEntity<Employee> create(@RequestBody Employee object) {
        Employee newobject = oTabla2Service.save(object);
        return new ResponseEntity<>(newobject, HttpStatus.CREATED);
    }

    @DeleteMapping("/employees/{id}")
    public ResponseEntity<HttpStatus> delete(@PathVariable("id") Long id) {
        oTabla2Service.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/employees/{id}")
    public ResponseEntity<Employee> update(@RequestBody Employee object, @PathVariable("id") Long id) {
        Employee objectfound = oTabla2Service.findById(id);
        if (object.getName()!=null) {
            objectfound.setName(object.getName());
        }
        if (object.getEmail()!=null) {
            objectfound.setEmail(object.getEmail());
        }
        if (object.getArea()!=null) {
            objectfound.setArea(object.getArea());
        }
        User o1 = oEntitie1Service.findById(object.getUser().getId());
        if (object.getUser()!=null) {
            objectfound.setUser(o1);
        }
        Employee newObject = oTabla2Service.save(objectfound);
        return new ResponseEntity<>(newObject, HttpStatus.OK);
    }
}
