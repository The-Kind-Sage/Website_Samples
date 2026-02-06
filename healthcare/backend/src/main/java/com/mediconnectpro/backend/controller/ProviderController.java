package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.model.Provider;
import com.mediconnectpro.backend.repository.ProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "http://localhost:5173")
public class ProviderController {

    @Autowired
    private ProviderRepository providerRepository;

    @GetMapping
    public List<Provider> getAllProviders() {
        return providerRepository.findAll();
    }

    @PostMapping
    public Provider addProvider(@RequestBody Provider provider) {
        return providerRepository.save(provider);
    }

    @DeleteMapping("/{id}")
    public void deleteProvider(@PathVariable Long id) {
        providerRepository.deleteById(id);
    }
}