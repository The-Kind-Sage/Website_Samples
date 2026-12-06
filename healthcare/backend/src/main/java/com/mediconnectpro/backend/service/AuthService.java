package com.mediconnectpro.backend.service;

import com.mediconnectpro.backend.dto.AuthDtos;
import com.mediconnectpro.backend.model.Provider;
import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.ProviderRepository;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ProviderRepository providerRepository;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository, ProviderRepository providerRepository) {
        this.userRepository = userRepository;
        this.providerRepository = providerRepository;
    }

    @Transactional
    public AuthDtos.AuthResponse signUp(AuthDtos.SignUpRequest request) {
        String requestedUserType = request.getUserType() == null ? "" : request.getUserType().toUpperCase();

        if (!requestedUserType.equals("PATIENT") && !requestedUserType.equals("PROVIDER")) {
            // Explicitly block admin creation from signup
            throw new IllegalArgumentException("Invalid signup role. Only PATIENT and PROVIDER signups are allowed.");
        }

        userRepository.findByEmail(request.getEmail()).ifPresent(u -> {
            throw new IllegalArgumentException("Email already registered");
        });

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setUserType(User.UserType.valueOf(requestedUserType));
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        userRepository.save(user);

        // If signing up as a provider, create a provider record
        if ("PROVIDER".equals(requestedUserType)) {
            Provider provider = new Provider();
            provider.setName(user.getFirstName() + " " + user.getLastName());
            provider.setEmail(user.getEmail());
            provider.setUserId(user.getId());
            // Set default values for other fields
            provider.setSpecialty("General Practice");
            provider.setDepartment("General Medicine");
            provider.setExperience("0 years");

            providerRepository.save(provider);
        }

        return AuthDtos.AuthResponse.fromUser(user);
    }

    public AuthDtos.AuthResponse signIn(AuthDtos.SignInRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        return AuthDtos.AuthResponse.fromUser(user);
    }
}
