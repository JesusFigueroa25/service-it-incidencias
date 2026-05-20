package backend.project.repositories;

import backend.project.entities.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TechnicalRepository extends JpaRepository<Technical, Long> {
    List<Technical> findByNameIgnoreCase(String varchar);

}