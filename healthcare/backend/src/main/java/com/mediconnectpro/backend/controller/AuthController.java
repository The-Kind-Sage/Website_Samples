package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.dto.AuthDtos;
import com.mediconnectpro.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthDtos.AuthResponse> signUp(@Valid @RequestBody AuthDtos.SignUpRequest request) {
        return ResponseEntity.ok(authService.signUp(request));
    }

    @PostMapping("/signin")
    public ResponseEntity<AuthDtos.AuthResponse> signIn(@Valid @RequestBody AuthDtos.SignInRequest request) {
        return ResponseEntity.ok(authService.signIn(request));
    }
}
