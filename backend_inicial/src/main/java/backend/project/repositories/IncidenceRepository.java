package backend.project.repositories;

import backend.project.entities.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

@Repository
public interface IncidenceRepository extends JpaRepository<Incidence, Long> {

    @Query(value = """
        SELECT * 
        FROM incidencias 
        WHERE employee_id = ?1 
        AND category_id = ?2 
        AND titulo = ?3
    """, nativeQuery = true)
    List<Incidence> findDuplicatedIncidence(Long employeeId, Long categoryId, String titulo);

}