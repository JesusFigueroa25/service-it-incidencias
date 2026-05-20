package backend.project.servicesimpl;

import backend.project.exceptions.*;
import backend.project.entities.*;
import backend.project.dtos.*;
import backend.project.repositories.AuthorityRepository;
import backend.project.repositories.UserRepository;
import backend.project.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    UserRepository userRepository;
    @Autowired
    AuthorityRepository authorityRepository;

    public List<Authority> authoritiesPerType(String type){
        List<Authority> authorityList=new ArrayList<>();
        List<String> authorityStringList= List.of(type.split(";"));
        for (String authorityString : authorityStringList) {
            Authority authorityFound = authorityRepository.findByName(authorityString);
            if (authorityFound!=null) {
                authorityList.add(authorityFound);
            }
        }
        return authorityList;
    }

    @Override
    public User register(DTOUser user) {

            User newUser = new User();
            newUser.setUserName(user.getUserName());
            newUser.setPassword(new BCryptPasswordEncoder().encode(user.getPassword()));
            newUser.setAuthorities(authoritiesPerType(user.getType()));

            return userRepository.save(newUser);

    }

    @Override
    public User changePassword(DTOUser userDto) {
        if (userDto.getUserName().length()>4 && userDto.getPassword().length()>4) {

            User userFound = userRepository.findByUserName(userDto.getUserName());
            if (userFound == null) {
                throw new ResourceNotFoundException("User name can not be found");
            };

            //userFound.setPassword(new BCryptPasswordEncoder().encode(userDto.getPassword()));
            userFound.setPasswordLastUpdate(new Date());
            return userRepository.save(userFound);
        } else {
            throw new IncompleteDataException("User name and password length can not be less than 4 characters");
        }
    }

    @Override
    public void delete(Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new ResourceNotFoundException("object with id: "+String.valueOf(id)
                    + " not found");
        }
        userRepository.deleteById(id);
    }

    @Override
    public List<User> listAll() {
        return userRepository.findAll();
    }

    @Override
    public User findById(Long id) {
        return userRepository.findById(id).orElse(null);
    }


}
