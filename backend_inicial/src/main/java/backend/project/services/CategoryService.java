package backend.project.services;
import backend.project.entities.Category;

import java.util.List;

public interface CategoryService {
    List<Category> listAll();
    List<Category> listByVar(String atributo);
    Category save(Category category);
    Category findById(Long id);
    void delete(Long id);
}
