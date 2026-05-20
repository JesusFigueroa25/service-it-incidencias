package backend.project.servicesimpl;

import backend.project.entities.Category;
import backend.project.exceptions.IncompleteDataException;
import backend.project.exceptions.KeyRepeatedDataException;
import backend.project.exceptions.ResourceNotFoundException;
import backend.project.repositories.CategoryRepository;
import backend.project.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    CategoryRepository entitieRepository;

    @Override
    public List<Category> listAll() {
        List<Category> listobjects = entitieRepository.findAll();
        for (Category obj : listobjects) {
            obj.setIncidences(null);
        }
        return listobjects;
    }

    @Override
    public List<Category> listByVar(String atributo) {
        List<Category> objects = entitieRepository.findAll();
        List<Category> filteredList = new ArrayList<>();

        for (Category object : objects) {
            if (object.getName().equalsIgnoreCase(atributo)) {
                filteredList.add(object);
            }
        }

        return filteredList;
    }

    @Override
    public Category save(Category object) {
        if (object.getName() == null || object.getName().trim().isEmpty()
                || object.getDescription() == null || object.getDescription().trim().isEmpty()) {
            throw new IncompleteDataException("Not all the necessary data has been entered to register an object");
        }

        List<Category> listDuplicated = entitieRepository.findByNameIgnoreCase(object.getName());

        if (listDuplicated.size() > 1 || (listDuplicated.size() == 1 &&
                !listDuplicated.get(0).getId().equals(object.getId()))) {
            throw new KeyRepeatedDataException("Category name cannot be duplicated");
        }

        return entitieRepository.save(object);
    }

    @Override
    public Category findById(Long id) {
        Category objetofound = entitieRepository.findById(id).orElse(null);
        if (objetofound == null) {
            throw new ResourceNotFoundException("There are no object with the id: " + id);
        }
        return objetofound;
    }

    @Override
    public void delete(Long id) {
        Category objeto = entitieRepository.findById(id).orElse(null);
        if (objeto == null) {
            throw new ResourceNotFoundException("object with id: " + id + " not found");
        }
        entitieRepository.deleteById(id);
    }
}