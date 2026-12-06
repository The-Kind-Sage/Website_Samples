package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/users")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AdminUserController {

    private final UserRepository userRepository;

    public AdminUserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get all patients
    @GetMapping("/patients")
    public List<User> getAllPatients() {
        return userRepository.findAll().stream()
                .filter(u -> u.getUserType() == User.UserType.PATIENT)
                .collect(Collectors.toList());
    }

    // Get single patient by ID
    @GetMapping("/patients/{id}")
    public ResponseEntity<User> getPatient(@PathVariable Long id) {
        return userRepository.findById(id)
                .filter(u -> u.getUserType() == User.UserType.PATIENT)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update patient basic info
    @PutMapping("/patients/{id}")
    public ResponseEntity<User> updatePatient(@PathVariable Long id, @RequestBody User updated) {
        return userRepository.findById(id)
                .filter(u -> u.getUserType() == User.UserType.PATIENT)
                .map(existing -> {
                    existing.setFirstName(updated.getFirstName());
                    existing.setLastName(updated.getLastName());
                    existing.setPhone(updated.getPhone());
                    // Do NOT change userType here
                    return ResponseEntity.ok(userRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete patient
   // Delete (or deactivate) patient
    @DeleteMapping("/patients/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}