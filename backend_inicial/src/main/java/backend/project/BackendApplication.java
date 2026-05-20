package backend.project;

import backend.project.entities.User;
import backend.project.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner updatePasswords(UserRepository userRepository) {
		return args -> {
			/*
			BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

			// 1. Buscamos todos los usuarios actuales en la base de datos
			List<User> users = userRepository.findAll();

			System.out.println(">>> Revisando encriptación de usuarios...");

			for (User user : users) {
				String currentPassword = user.getPassword();

				// 2. Verificamos si la contraseña NO está encriptada
				// Los hashes de BCrypt siempre empiezan con $2a$ o $2y$
				if (currentPassword != null && !currentPassword.startsWith("$2a$")) {

					// 3. Encriptamos la contraseña plana y actualizamos
					String encryptedPassword = encoder.encode(currentPassword);
					user.setPassword(encryptedPassword);
					userRepository.save(user);

					System.out.println("Contraseña encriptada para el usuario: " + user.getUserName());
				}
			}*/
			System.out.println(">>> Proceso de actualización finalizado.");
		};
	}
}