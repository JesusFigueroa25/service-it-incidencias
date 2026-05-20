package backend.project.services;

import backend.project.dtos.DTOUser;
import backend.project.entities.User;

import java.util.List;

public interface UserService {

    public List<User> listAll();
    User findById(Long id);
    User register(DTOUser user);
    User changePassword(DTOUser user);
    public void delete(Long id);
}
