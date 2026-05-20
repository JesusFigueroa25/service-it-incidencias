package backend.project.controllers;

import backend.project.entities.*;
import backend.project.services.*;
import backend.project.services.StatusService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api")

public class StatusController {

    @Autowired
    StatusService oTabla1Service;

    @GetMapping("/status")
    public ResponseEntity<List<Status>> getAll() {
        List<Status> listobjects = oTabla1Service.listAll();
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }
    @GetMapping("/status/reporte/{var}")
    public ResponseEntity<List<Status>> getAllVar(@PathVariable("var") String var) {
        List<Status> listobjects = oTabla1Service.listByVar(var);
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }
    @GetMapping("/status/{id}")
    public ResponseEntity<Status> getById(@PathVariable("id") Long id) {
        Status object = oTabla1Service.findById(id);
        return new ResponseEntity<>(object, HttpStatus.OK);
    }

    @PostMapping("/status")
    public ResponseEntity<Status> create(@RequestBody Status object) {
        Status newobject = oTabla1Service.save(object);
        return new ResponseEntity<>(newobject, HttpStatus.CREATED);
    }

    @DeleteMapping("/status/{id}")
    public ResponseEntity<HttpStatus> delete(@PathVariable("id") Long id) {
        oTabla1Service.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<Status> update(@RequestBody Status object, @PathVariable("id") Long id) {
        Status objectfound = oTabla1Service.findById(id);
        if (object.getName()!=null) {
            objectfound.setName(object.getName());
        }
        if (object.getDescription()!=null) {
            objectfound.setDescription(object.getDescription());
        }
        Status newObject = oTabla1Service.save(objectfound);
        return new ResponseEntity<>(newObject, HttpStatus.OK);
    }
}
    