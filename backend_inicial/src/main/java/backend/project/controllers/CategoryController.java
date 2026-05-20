package backend.project.controllers;
import backend.project.entities.*;
import backend.project.services.*;
import backend.project.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api")

public class CategoryController {

    @Autowired
    CategoryService oTabla1Service;

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getAll() {
        List<Category> listobjects = oTabla1Service.listAll();
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }
    @GetMapping("/categories/reporte/{var}")
    public ResponseEntity<List<Category>> getAllVar(@PathVariable("var") String var) {
        List<Category> listobjects = oTabla1Service.listByVar(var);
        return new ResponseEntity<>(listobjects, HttpStatus.OK);
    }

    @GetMapping("/categories/{id}")
    public ResponseEntity<Category> getById(@PathVariable("id") Long id) {
        Category object = oTabla1Service.findById(id);
        return new ResponseEntity<>(object, HttpStatus.OK);
    }

    @PostMapping("/categories")
    public ResponseEntity<Category> create(@RequestBody Category object) {
        Category newobject = oTabla1Service.save(object);
        return new ResponseEntity<>(newobject, HttpStatus.CREATED);
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<HttpStatus> delete(@PathVariable("id") Long id) {
        oTabla1Service.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<Category> update(@RequestBody Category object, @PathVariable("id") Long id) {
        Category objectfound = oTabla1Service.findById(id);
        if (object.getName()!=null) {
            objectfound.setName(object.getName());
        }
        if (object.getDescription()!=null) {
            objectfound.setDescription(object.getDescription());
        }
    
        Category newObject = oTabla1Service.save(objectfound);
        return new ResponseEntity<>(newObject, HttpStatus.OK);
    }
}
    