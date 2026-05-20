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

public class TechnicalController {

    @Autowired
    TechnicalService oTabla1Service;

    @GetMapping("/technicals")
    public ResponseEntity<List<Technical>> getAll() {
        List<Technical> listobjects = oTabla1Service.listAll();
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }
    @GetMapping("/technicals/reporte/{var}")
    public ResponseEntity<List<Technical>> getAllVar(@PathVariable("var") String var) {
        List<Technical> listobjects = oTabla1Service.listByVar(var);
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }
    @GetMapping("/technicals/{id}")
    public ResponseEntity<Technical> getById(@PathVariable("id") Long id) {
        Technical object = oTabla1Service.findById(id);
        return new ResponseEntity<>(object, HttpStatus.OK);
    }

    @PostMapping("/technicals")
    public ResponseEntity<Technical> create(@RequestBody Technical object) {
        Technical newobject = oTabla1Service.save(object);
        return new ResponseEntity<>(newobject, HttpStatus.CREATED);
    }

    @DeleteMapping("/technicals/{id}")
    public ResponseEntity<HttpStatus> delete(@PathVariable("id") Long id) {
        oTabla1Service.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/technicals/{id}")
    public ResponseEntity<Technical> update(@RequestBody Technical object, @PathVariable("id") Long id) {
        Technical objectfound = oTabla1Service.findById(id);
        if (object.getName()!=null) {
            objectfound.setName(object.getName());
        }
        if (object.getEspeciality()!=null) {
            objectfound.setEspeciality(object.getEspeciality());
        }
   
        Technical newObject = oTabla1Service.save(objectfound);
        return new ResponseEntity<>(newObject, HttpStatus.OK);
    }
}
    