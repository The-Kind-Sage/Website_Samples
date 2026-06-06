package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.model.Provider;
import com.mediconnectpro.backend.repository.ProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class ProviderController {

    @Autowired
    private ProviderRepository providerRepository;

    @GetMapping
    public List<Provider> getAllProviders() {
        return providerRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Provider> getProviderById(@PathVariable Long id) {
        return providerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Provider> getProviderByUserId(@PathVariable Long userId) {
        return providerRepository.findByUserId(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Provider addProvider(@RequestBody Provider provider) {
        return providerRepository.save(provider);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Provider> updateProvider(@PathVariable Long id, @RequestBody Provider providerDetails) {
        return providerRepository.findById(id)
                .map(provider -> {
                    provider.setName(providerDetails.getName());
                    provider.setSpecialty(providerDetails.getSpecialty());
                    provider.setDepartment(providerDetails.getDepartment());
                    provider.setExperience(providerDetails.getExperience());
                    provider.setEmail(providerDetails.getEmail());
                    if (providerDetails.getUserId() != null) {
                        provider.setUserId(providerDetails.getUserId());
                    }
                    return ResponseEntity.ok(providerRepository.save(provider));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProvider(@PathVariable Long id) {
        if (providerRepository.existsById(id)) {
            providerRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}