CorsConfig.java:
package com.mediconnectpro.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.List;

@Configuration
public class CorsConfig {

    @Value("${app.cors.allowed-origins:http://localhost:5173}")
    private String allowedOrigins;

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.setAllowedOrigins(List.of(allowedOrigins.split(",")));
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }

    @Bean
    public org.springframework.web.cors.CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.setAllowedOrigins(List.of(allowedOrigins.split(",")));
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}

SecurityConfig.java:
package com.mediconnectpro.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
            );
        return http.build();
    }
}

AppointmentController.java:
package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.dto.AppointmentDtos;
import com.mediconnectpro.backend.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    public ResponseEntity<AppointmentDtos.AppointmentResponse> create(@Valid @RequestBody AppointmentDtos.CreateAppointmentRequest request) {
        return ResponseEntity.ok(appointmentService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> all() {
        return ResponseEntity.ok(appointmentService.all());
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> byPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(appointmentService.byPatient(patientId));
    }

    @GetMapping("/provider/{providerId}")
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> byProvider(@PathVariable Long providerId) {
        return ResponseEntity.ok(appointmentService.byProvider(providerId));
    }

    @GetMapping("/provider/{providerId}/availability")
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> providerAvailability(
            @PathVariable Long providerId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to
    ) {
        return ResponseEntity.ok(appointmentService.providerAvailability(providerId, from, to));
    }
}

AuthController.java:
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


GlobalExceptionHandler.java:
package com.mediconnectpro.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgumentException(IllegalArgumentException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.BAD_REQUEST.value());
        response.put("error", "Bad Request");
        response.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationException(MethodArgumentNotValidException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.BAD_REQUEST.value());
        response.put("error", "Validation Error");
        response.put("message", "Invalid input provided");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGlobalException(Exception ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        response.put("error", "Internal Server Error");
        response.put("message", ex.getMessage() != null ? ex.getMessage() : "An unexpected error occurred");
        
        ex.printStackTrace(); // Log the full stack trace for debugging
        
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}


ProviderController.java:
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

AppointmentDtos.java:
package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.Appointment;

import java.time.LocalDateTime;

public class AppointmentDtos {

    public static class CreateAppointmentRequest {
        private Long patientId;
        private Long providerId;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private String notes;

        public Long getPatientId() { return patientId; }
        public void setPatientId(Long patientId) { this.patientId = patientId; }

        public Long getProviderId() { return providerId; }
        public void setProviderId(Long providerId) { this.providerId = providerId; }

        public LocalDateTime getStartTime() { return startTime; }
        public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

        public LocalDateTime getEndTime() { return endTime; }
        public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
    }

    public static class AppointmentResponse {
        private Long id;
        private Long patientId;
        private String patientName;
        private Long providerId;
        private String providerName;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private String status;
        private String notes;

        public Long getId() { return id; }
        public Long getPatientId() { return patientId; }
        public String getPatientName() { return patientName; }
        public Long getProviderId() { return providerId; }
        public String getProviderName() { return providerName; }
        public LocalDateTime getStartTime() { return startTime; }
        public LocalDateTime getEndTime() { return endTime; }
        public String getStatus() { return status; }
        public String getNotes() { return notes; }

        public static AppointmentResponse fromEntity(Appointment a) {
            AppointmentResponse r = new AppointmentResponse();
            r.id = a.getId();
            r.patientId = a.getPatient().getId();
            r.patientName = a.getPatient().getFirstName() + " " + a.getPatient().getLastName();
            r.providerId = a.getProvider().getId();
            r.providerName = a.getProvider().getFirstName() + " " + a.getProvider().getLastName();
            r.startTime = a.getStartTime();
            r.endTime = a.getEndTime();
            r.status = a.getStatus().name();
            r.notes = a.getNotes();
            return r;
        }
    }
}


AuthDtos.java:
package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public static class SignUpRequest {
        @NotBlank
        private String firstName;

        @NotBlank
        private String lastName;

        @Email
        @NotBlank
        private String email;

        @NotBlank
        @Size(min = 8)
        private String password;

        private String phone;

        @NotBlank
        private String userType; // PATIENT, PROVIDER, ADMIN

        public SignUpRequest() {}

        public SignUpRequest(String firstName, String lastName, String email, String password, String phone, String userType) {
            this.firstName = firstName;
            this.lastName = lastName;
            this.email = email;
            this.password = password;
            this.phone = phone;
            this.userType = userType;
        }

        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getUserType() { return userType; }
        public void setUserType(String userType) { this.userType = userType; }
    }

    public static class SignInRequest {
        @Email
        @NotBlank
        private String email;

        @NotBlank
        private String password;

        public SignInRequest() {}

        public SignInRequest(String email, String password) {
            this.email = email;
            this.password = password;
        }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class AuthResponse {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;
        private String userType;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getUserType() { return userType; }
        public void setUserType(String userType) { this.userType = userType; }

        public static AuthResponse fromUser(User user) {
            AuthResponse r = new AuthResponse();
            r.id = user.getId();
            r.firstName = user.getFirstName();
            r.lastName = user.getLastName();
            r.email = user.getEmail();
            r.userType = user.getUserType().name();
            return r;
        }
    }
}


Appointment.java:
package com.mediconnectpro.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private User patient;

    @ManyToOne(optional = false)
    private User provider;

    @NotNull
    @FutureOrPresent
    private LocalDateTime startTime;

    @NotNull
    @FutureOrPresent
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private Status status = Status.CONFIRMED;

    private String notes;

    public Appointment() {}

    public Appointment(Long id, User patient, User provider, LocalDateTime startTime, LocalDateTime endTime, Status status, String notes) {
        this.id = id;
        this.patient = patient;
        this.provider = provider;
        this.startTime = startTime;
        this.endTime = endTime;
        this.status = status;
        this.notes = notes;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getPatient() { return patient; }
    public void setPatient(User patient) { this.patient = patient; }

    public User getProvider() { return provider; }
    public void setProvider(User provider) { this.provider = provider; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public enum Status {
        PENDING,
        CONFIRMED,
        COMPLETED,
        CANCELLED
    }
}


Provider.java:
package com.mediconnectpro.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "providers")
public class Provider {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String specialty;
    private String experience;
    private String patients;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSpecialty() { return specialty; }
    public void setSpecialty(String specialty) { this.specialty = specialty; }
    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }
    public String getPatients() { return patients; }
    public void setPatients(String patients) { this.patients = patients; }
}

User.java:
package com.mediconnectpro.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String firstName;

    @NotBlank
    private String lastName;

    @Email
    @Column(unique = true, nullable = false)
    private String email;

    @NotBlank
    private String passwordHash;

    private String phone;

    @Enumerated(EnumType.STRING)
    private UserType userType;

    private LocalDateTime createdAt = LocalDateTime.now();

    public User() {}

    public User(Long id, String firstName, String lastName, String email, String passwordHash, String phone, UserType userType, LocalDateTime createdAt) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.passwordHash = passwordHash;
        this.phone = phone;
        this.userType = userType;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public UserType getUserType() { return userType; }
    public void setUserType(UserType userType) { this.userType = userType; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public enum UserType {
        PATIENT,
        PROVIDER,
        ADMIN
    }
}



AppointmentRepository.java:
package com.mediconnectpro.backend.repository;

import com.mediconnectpro.backend.model.Appointment;
import com.mediconnectpro.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(User patient);
    List<Appointment> findByProvider(User provider);
    List<Appointment> findByProviderAndStartTimeBetween(User provider, LocalDateTime start, LocalDateTime end);
}



ProviderRepository.java:
package com.mediconnectpro.backend.repository;

import com.mediconnectpro.backend.model.Provider;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProviderRepository extends JpaRepository<Provider, Long> {
}


UserRepository.java:
package com.mediconnectpro.backend.repository;

import com.mediconnectpro.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}



AppointmentService.java:
package com.mediconnectpro.backend.service;

import com.mediconnectpro.backend.dto.AppointmentDtos;
import com.mediconnectpro.backend.model.Appointment;
import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.AppointmentRepository;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public AppointmentService(AppointmentRepository appointmentRepository, UserRepository userRepository) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public AppointmentDtos.AppointmentResponse create(AppointmentDtos.CreateAppointmentRequest request) {
        User patient = userRepository.findById(nonNull(request.getPatientId()))
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        User provider = userRepository.findById(nonNull(request.getProviderId()))
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setProvider(provider);
        appointment.setStartTime(request.getStartTime());
        appointment.setEndTime(request.getEndTime());
        appointment.setNotes(request.getNotes());

        appointmentRepository.save(appointment);
        return AppointmentDtos.AppointmentResponse.fromEntity(appointment);
    }

    private static Long nonNull(Long value) {
        return value;
    }

    public List<AppointmentDtos.AppointmentResponse> all() {
        return appointmentRepository.findAll().stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byPatient(Long patientId) {
        User patient = userRepository.findById(nonNull(patientId))
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return appointmentRepository.findByPatient(patient).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byProvider(Long providerId) {
        User provider = userRepository.findById(nonNull(providerId))
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProvider(provider).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> providerAvailability(Long providerId, LocalDateTime from, LocalDateTime to) {
        User provider = userRepository.findById(nonNull(providerId))
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProviderAndStartTimeBetween(provider, from, to).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }
}



AuthService.java:
package com.mediconnectpro.backend.service;

import com.mediconnectpro.backend.dto.AuthDtos;
import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public AuthDtos.AuthResponse signUp(AuthDtos.SignUpRequest request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(u -> {
            throw new IllegalArgumentException("Email already registered");
        });

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setUserType(User.UserType.valueOf(request.getUserType().toUpperCase()));
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        userRepository.save(user);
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



MediConnectProApplication.java:
package com.mediconnectpro.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MediConnectProApplication {
    public static void main(String[] args) {
        SpringApplication.run(MediConnectProApplication.class, args);
    }
}


pom.xml:
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.mediconnectpro</groupId>
    <artifactId>mediconnectpro-backend</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>MediConnect Pro Backend</name>
    <description>Spring Boot backend for MediConnect Pro</description>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.5</version>
        <relativePath/>
    </parent>

   <properties>
    <java.version>21</java.version>
    <maven.compiler.source>21</maven.compiler.source>
    <maven.compiler.target>21</maven.compiler.target>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
</properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>
        <!-- MySQL Driver for production database -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
            <!-- using default compiler settings provided by Spring Boot parent -->
        </plugins>
    </build>

    <profiles>
        <profile>
            <id>dev</id>
            <properties>
                <spring.profiles.active>dev</spring.profiles.active>
            </properties>
        </profile>
    </profiles>
</project>


AdminDashboard.tsx:
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getAppointmentsByProvider, 
  getAllAppointments, 
  getAllProviders, 
  addProvider, 
  deleteProvider,
  updateAppointmentStatus 
} from '../utils/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  // --- Auth & User State ---
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  // --- Data States ---
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<any[]>([]);
  const [providers, setProviders] = useState<any[]>([]);
  const [selectedProviderAppointments, setSelectedProviderAppointments] = useState<any[]>([]);
  
  // --- UI & Filter States (All 6 Fixed) ---
  const [loading, setLoading] = useState(false); 
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null); 
  const [searchQuery, setSearchQuery] = useState(''); 
  const [filterStatus, setFilterStatus] = useState('all'); 
  const [providerIdSearch, setProviderIdSearch] = useState(''); 

  // --- Modal & Editing States ---
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null); 
  const [showProviderDetail, setShowProviderDetail] = useState<any | null>(null); 
  const [showAddProvider, setShowAddProvider] = useState(false); 

  // --- Form States ---
  const [newProvider, setNewProvider] = useState({
    name: '',
    specialty: '',
    experience: '',
    department: '',
    patients: '0'
  });

  // Initial Security Check and Data Fetch
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.role !== 'admin') {
        navigate('/patient-dashboard');
      } else {
        setUser(parsed);
        loadAllData();
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  // Comprehensive Data Loading Logic
  const loadAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [aptData, provData] = await Promise.all([
        getAllAppointments(),
        getAllProviders()
      ]);

      // Manually formatting dates to ensure display consistency
      const formattedApts = (aptData || []).map((apt: any) => ({
        ...apt,
        displayDate: new Date(apt.startTime).toLocaleDateString(),
        displayTime: new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        doctorName: apt.providerName || `Dr. ${apt.providerId}`,
      }));

      setAppointments(formattedApts);
      setProviders(provData || []);
    } catch (err: any) {
      setError("Critical Error: Unable to synchronize with the medical database.");
      console.error("Load Error:", err);
    } finally {
      // Adding a slight delay so the loading state is actually visible to the user
      setTimeout(() => setLoading(false), 300);
    }
  };

  // Complex Filtering Logic (Fixes searchQuery and filterStatus warnings)
  useEffect(() => {
    let result = [...appointments];

    if (searchQuery.trim() !== '') {
      result = result.filter(apt => 
        apt.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.doctorName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      result = result.filter(apt => apt.status === filterStatus);
    }

    setFilteredAppointments(result);
  }, [searchQuery, filterStatus, appointments]);

  // Provider Detail Fetcher
  const fetchProviderSpecificDetails = async (provider: any) => {
    setShowProviderDetail(provider);
    setDetailsLoading(true);
    try {
      const data = await getAppointmentsByProvider(provider.id);
      setSelectedProviderAppointments(data || []);
    } catch (err) {
      setError("Could not retrieve the doctor's specific schedule.");
    } finally {
      setDetailsLoading(false);
    }
  };

  // CRUD Operations
  const handleAddProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addProvider(newProvider);
      setShowAddProvider(false);
      setNewProvider({ name: '', specialty: '', experience: '', department: '', patients: '0' });
      await loadAllData(); 
    } catch (err: any) {
      setError("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (showDeleteConfirm === null) return;
    setLoading(true);
    try {
      await deleteProvider(showDeleteConfirm);
      await loadAllData();
      setShowDeleteConfirm(null);
    } catch (err: any) {
      setError("Deletion failed. Please ensure no active appointments are linked.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    setLoading(true);
    try {
      await updateAppointmentStatus(id, status);
      setEditingId(null);
      await loadAllData();
    } catch (err) {
      setError("Update failed. Server rejected the status change.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="admin-layout-wrapper">
      
      {/* 1. Full-Screen Loading Mask */}
      {loading && (
        <div className="loading-mask">
          <div className="loader-icon"></div>
          <p>Syncing Data...</p>
        </div>
      )}

      <header className="admin-navbar">
        <div className="nav-brand">MediConnect <span>Admin Panel</span></div>
        <div className="nav-user">
          <span>Welcome, {user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main-content">
        
        {/* 2. Dynamic Error Notification */}
        {error && (
          <div className="error-alert-box">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button className="close-error" onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {/* Tab Navigation Area */}
        <nav className="admin-tabs">
          <button 
            className={activeTab === 'overview' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('overview')}
          >
            Dashboard Overview
          </button>
          <button 
            className={activeTab === 'appointments' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('appointments')}
          >
            Manage Appointments
          </button>
          <button 
            className={activeTab === 'providers' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('providers')}
          >
            Medical Providers
          </button>
        </nav>

        <section className="tab-panel-container">
          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="overview-card">
                <h4>Total Appointments</h4>
                <div className="stat-value">{appointments.length}</div>
              </div>
              <div className="overview-card">
                <h4>Registered Doctors</h4>
                <div className="stat-value color-indigo">{providers.length}</div>
              </div>
              <div className="overview-card">
                <h4>Unique Patients</h4>
                <div className="stat-value color-blue">
                  {new Set(appointments.map(a => a.patientId)).size}
                </div>
              </div>
            </div>
          )}

          {/* APPOINTMENTS PANEL */}
          {activeTab === 'appointments' && (
            <div className="management-table-area">
              <div className="table-controls">
                <div className="search-box">
                  <label>Search:</label>
                  <input 
                    type="text" 
                    placeholder="By Patient or Doctor name..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                  />
                </div>
                <div className="filter-box">
                  <label>Status:</label>
                  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                    <option value="all">All Records</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Patient Name</th>
                    <th>Assigned Doctor</th>
                    <th>Date & Time</th>
                    <th>Current Status</th>
                    <th>Control</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length > 0 ? (
                    filteredAppointments.map(apt => (
                      <tr key={apt.id}>
                        <td>#{apt.id}</td>
                        <td className="bold">{apt.patientName}</td>
                        <td>{apt.doctorName}</td>
                        <td>{apt.displayDate} @ {apt.displayTime}</td>
                        <td>
                          <span className={`status-pill ${apt.status.toLowerCase()}`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="action-cell">
                          <button className="edit-action" onClick={() => { setEditingId(apt.id); setEditingStatus(apt.status); }}>Edit</button>
                          <button className="delete-action" onClick={() => setShowDeleteConfirm(apt.id)}>Remove</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={6} className="no-data">No appointments match your criteria.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* PROVIDERS PANEL */}
          {activeTab === 'providers' && (
            <div className="provider-management-area">
              <div className="provider-header-row">
                <div className="id-filter">
                  <input 
                    type="text" 
                    placeholder="Search by Doctor ID..." 
                    value={providerIdSearch} 
                    onChange={(e) => setProviderIdSearch(e.target.value)} 
                  />
                </div>
                <button className="add-doctor-btn" onClick={() => setShowAddProvider(true)}>+ Register New Doctor</button>
              </div>

              <div className="provider-card-list">
                {providers
                  .filter(p => !providerIdSearch || p.id.toString().includes(providerIdSearch))
                  .map(doc => (
                    <div key={doc.id} className="provider-display-card">
                      <button className="card-delete-trigger" onClick={() => setShowDeleteConfirm(doc.id)} title="Remove Provider">×</button>
                      <div className="doc-avatar">{doc.name.charAt(0)}</div>
                      <h5>Dr. {doc.name}</h5>
                      <p className="doc-specialty">{doc.specialty}</p>
                      <p className="doc-id-tag">Internal ID: {doc.id}</p>
                      <button className="view-details-btn" onClick={() => fetchProviderSpecificDetails(doc)}>View Appointments</button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* --- EXTERNAL UI COMPONENTS (MODALS) --- */}

      {/* 3. Delete Confirmation Overlay */}
      {showDeleteConfirm !== null && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box delete-confirm">
            <div className="modal-header">Confirm Deletion</div>
            <div className="modal-body">
              <p>Are you sure you want to delete record <strong>#{showDeleteConfirm}</strong>?</p>
              <p className="warning-text">This action cannot be undone and will affect database integrity.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
              <button className="btn-danger" onClick={executeDelete}>Yes, Delete Permanently</button>
            </div>
          </div>
        </div>
      )}

      {/* Provider Details View */}
      {showProviderDetail && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box large-modal">
            <div className="modal-header">
              <h3>Schedule for Dr. {showProviderDetail.name}</h3>
              <button className="close-modal" onClick={() => setShowProviderDetail(null)}>×</button>
            </div>
            <div className="modal-body">
              {detailsLoading ? (
                <div className="modal-loader">Retrieving Schedule...</div>
              ) : (
                <div className="schedule-list">
                  {selectedProviderAppointments.length > 0 ? (
                    selectedProviderAppointments.map((a: any) => (
                      <div key={a.id} className="schedule-item">
                        <span className="patient-name">{a.patientName || "Unknown Patient"}</span>
                        <span className="apt-date">{new Date(a.startTime).toLocaleDateString()}</span>
                        <span className={`apt-status ${a.status.toLowerCase()}`}>{a.status}</span>
                      </div>
                    ))
                  ) : <p className="empty-msg">No appointments scheduled for this doctor.</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Interface */}
      {editingId !== null && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box status-modal">
            <div className="modal-header">Update Appointment #{editingId}</div>
            <div className="modal-body">
              <label>Select New Status:</label>
              <select value={editingStatus} onChange={e => setEditingStatus(e.target.value)}>
                <option value="Pending">Pending Review</option>
                <option value="Confirmed">Confirmed / Active</option>
                <option value="Completed">Visit Completed</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              <button className="btn-primary" onClick={() => handleUpdateStatus(editingId, editingStatus)}>Apply Change</button>
            </div>
          </div>
        </div>
      )}

      {/* Register Doctor Modal */}
      {showAddProvider && (
        <div className="modal-overlay-bg">
          <form className="modal-dialog-box" onSubmit={handleAddProvider}>
            <div className="modal-header">Register New Provider</div>
            <div className="modal-body form-grid">
              <div className="field">
                <label>Doctor Name</label>
                <input required value={newProvider.name} onChange={e => setNewProvider({...newProvider, name: e.target.value})} />
              </div>
              <div className="field">
                <label>Specialty</label>
                <input required value={newProvider.specialty} onChange={e => setNewProvider({...newProvider, specialty: e.target.value})} />
              </div>
              <div className="field">
                <label>Department</label>
                <input required value={newProvider.department} onChange={e => setNewProvider({...newProvider, department: e.target.value})} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowAddProvider(false)}>Close</button>
              <button type="submit" className="btn-primary">Register Doctor</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}


PatientBooking.tsx:
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postAppointment, getAllProviders, getAppointmentsByPatient, updateAppointmentStatus } from '../utils/api';

export default function PatientBooking() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState({ providers: [], appointments: [] });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ error: '', success: '' });

  // Form & Modal States
  const [form, setForm] = useState({ providerId: '', start: '', notes: '', duration: '30' });
  const [reschedule, setReschedule] = useState({ id: null as number | null, time: '' });

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) return navigate('/');
    const parsed = JSON.parse(stored);
    setUser(parsed);
    loadData(parsed.id);
  }, [navigate]);

  const loadData = async (uid: number) => {
    setLoading(true);
    try {
      const [p, a] = await Promise.all([getAllProviders(), getAppointmentsByPatient(uid)]);
      setData({ providers: p || [], appointments: a || [] });
    } catch { setMsg({ ...msg, error: 'Sync failed' }); }
    finally { setLoading(false); }
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const end = new Date(new Date(form.start).getTime() + parseInt(form.duration) * 60000).toISOString().slice(0, 16);
      await postAppointment({ 
        patientId: user.id, providerId: Number(form.providerId), 
        startTime: form.start, endTime: end, notes: form.notes 
      });
      setMsg({ error: '', success: 'Booked!' });
      loadData(user.id);
    } catch (err: any) { setMsg({ success: '', error: err.message }); }
    finally { setLoading(false); }
  };

  const handleReschedule = async () => {
    if (!reschedule.id || !reschedule.time) return;
    try {
      await updateAppointmentStatus(reschedule.id, "Rescheduled"); // Example API call
      setReschedule({ id: null, time: '' });
      loadData(user.id);
    } catch { setMsg({ ...msg, error: 'Update failed' }); }
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <nav className="flex gap-4 mb-6 border-b pb-2">
        {['overview', 'book', 'history'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className={`capitalize ${activeTab === t ? 'text-teal-600 font-bold' : ''}`}>{t}</button>
        ))}
        <button onClick={() => { localStorage.clear(); navigate('/'); }} className="ml-auto text-red-500">Logout</button>
      </nav>

      {msg.error && <p className="text-red-500 bg-red-50 p-2 rounded">{msg.error}</p>}
      {msg.success && <p className="text-green-500 bg-green-50 p-2 rounded">{msg.success}</p>}

      {activeTab === 'book' && (
        <form onSubmit={handleBook} className="grid gap-4 bg-white p-6 shadow-md rounded-xl">
          <select onChange={e => setForm({...form, providerId: e.target.value})} className="border p-2 rounded">
            <option value="">Select Doctor</option>
            {data.providers.map((d: any) => <option key={d.id} value={d.id}>Dr. {d.name}</option>)}
          </select>
          <input type="datetime-local" onChange={e => setForm({...form, start: e.target.value})} className="border p-2 rounded" />
          <button className="bg-teal-600 text-white p-2 rounded font-bold">{loading ? '...' : 'Confirm Booking'}</button>
        </form>
      )}

      {activeTab === 'history' && (
        <div className="grid gap-2">
          {data.appointments.map((a: any) => (
            <div key={a.id} className="border p-4 rounded-lg flex justify-between">
              <div><b>{a.providerName || `Dr. ${a.providerId}`}</b> <p>{new Date(a.startTime).toLocaleString()}</p></div>
              <button onClick={() => setReschedule({ id: a.id, time: '' })} className="text-teal-600 underline">Reschedule</button>
            </div>
          ))}
        </div>
      )}

      {reschedule.id && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl">
            <h2 className="font-bold mb-4">New Date for #{reschedule.id}</h2>
            <input type="datetime-local" value={reschedule.time} onChange={e => setReschedule({...reschedule, time: e.target.value})} className="border p-2 mb-4 w-full" />
            <div className="flex gap-2">
              <button onClick={() => setReschedule({ id: null, time: '' })} className="flex-1">Cancel</button>
              <button onClick={handleReschedule} className="flex-1 bg-teal-600 text-white rounded">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


api.ts:
export const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8080/api' : '/api';

/**
 * Helper to ensure dates are in the format Java LocalDateTime expects: YYYY-MM-DDTHH:mm:ss
 */
function formatLocalDateTime(dateInput: any) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return dateInput; // Return as-is if invalid
  
  const pad = (n: number) => n.toString().padStart(2, '0');
  
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
}

/**
 * Helper to handle fetch responses and errors consistently
 */
async function handleResponse(res: Response) {
  if (!res.ok) {
    const error = await res.text();
    console.error('API Error Response:', error);
    throw new Error(error || `HTTP ${res.status}`);
  }
  if (res.status === 204 || res.headers.get("content-length") === "0") {
    return null;
  }
  return res.json();
}

// ==========================================
// APPOINTMENT ENDPOINTS
// ==========================================

export async function postAppointment(payload: any) {
  try {
    // FIX: Format the startTime so Java can read it
    const correctedPayload = {
      ...payload,
      startTime: payload.startTime ? formatLocalDateTime(payload.startTime) : payload.startTime
    };

    const res = await fetch(`${API_BASE}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(correctedPayload),
    });
    return handleResponse(res);
  } catch (err: any) {
    console.error('Fetch error:', err);
    throw err;
  }
}

export async function getAppointmentsByProvider(providerId: number) {
  const res = await fetch(`${API_BASE}/appointments/provider/${providerId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getAppointmentsByPatient(patientId: number) {
  const res = await fetch(`${API_BASE}/appointments/patient/${patientId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getAllAppointments() {
  const res = await fetch(`${API_BASE}/appointments`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

// ==========================================
// PROVIDER (DOCTOR) ENDPOINTS
// ==========================================

export async function getAllProviders() {
  const res = await fetch(`${API_BASE}/providers`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function addProvider(payload: any) {
  const res = await fetch(`${API_BASE}/providers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function updateProvider(id: number, payload: any) {
  const res = await fetch(`${API_BASE}/providers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function deleteProvider(id: number) {
  const res = await fetch(`${API_BASE}/providers/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return handleResponse(res);
}

/**
 * Updates an appointment status
 * Fixed URL to use API_BASE and added credentials
 */
export const updateAppointmentStatus = async (id: number, status: string) => {
  const response = await fetch(`${API_BASE}/appointments/${id}/status`, {
    method: 'PUT', // Changed to PUT as is common for Java status updates
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ status }),
  });

  return handleResponse(response);
};

export const signupUser = async (userData: any) => {
  const response = await fetch(`${API_BASE}/auth/signup`, { // or your specific signup endpoint
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
};



cn.ts:
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


App.tsx:
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Icons Components
const HeartPulseIcon = () => (
  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h4l3-9 4 18 3-9h4" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserGroupIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const DocumentIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const RocketIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

// Navigation Component
const Navigation = ({ currentSlide, setCurrentSlide, onOpenAuth }: { currentSlide: number; setCurrentSlide: (n: number) => void; onOpenAuth: (tab: 'signin' | 'signup') => void }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = { current: null as NodeJS.Timeout | null };

  const navItems = [
    { label: 'Home', slide: 0 },
    { 
      label: 'About', 
      dropdown: [
        { label: 'Problem Statement', slide: 1 },
        { label: 'Our Solution', slide: 2 },
        { label: 'Our Team', slide: 10 },
      ]
    },
    { 
      label: 'Features', 
      dropdown: [
        { label: 'For Patients', slide: 3 },
        { label: 'For Providers', slide: 4 },
        { label: 'User Journey', slide: 5 },
      ]
    },
    { 
      label: 'Platform', 
      dropdown: [
        { label: 'Security & Privacy', slide: 6 },
        { label: 'Live Demo', slide: 7 },
      ]
    },
    { label: 'Impact', slide: 8 },
    { label: 'Roadmap', slide: 9 },
    { label: 'Contact', slide: 11 },
  ];

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentSlide(0)}>
            <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h4l3-9 4 18 3-9h4" />
              </svg>
            </div>
            <span className="text-xl font-bold gradient-text">MediConnect Pro</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <div key={index} className="relative">
                {item.dropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                        item.dropdown.some(d => d.slide === currentSlide)
                          ? 'text-teal-600 bg-teal-50'
                          : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                      }`}
                    >
                      {item.label}
                      <svg className={`w-4 h-4 transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {/* Dropdown Menu */}
                    <div 
                      className={`absolute top-full left-0 pt-2 w-52 transition-all duration-200 ${
                        activeDropdown === item.label 
                          ? 'opacity-100 visible translate-y-0' 
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                        {item.dropdown.map((subItem, subIndex) => (
                          <button
                            key={subIndex}
                            onClick={() => {
                              setCurrentSlide(subItem.slide);
                              setActiveDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-3 text-sm transition-all flex items-center gap-3 ${
                              currentSlide === subItem.slide
                                ? 'text-teal-600 bg-teal-50 font-medium'
                                : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                            }`}
                          >
                            <span className={`w-2 h-2 rounded-full ${currentSlide === subItem.slide ? 'bg-teal-500' : 'bg-gray-300'}`}></span>
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setCurrentSlide(item.slide!)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentSlide === item.slide
                        ? 'text-teal-600 bg-teal-50'
                        : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <button 
              onClick={() => onOpenAuth('signup')}
              className="px-6 py-2.5 text-sm font-medium text-white hero-gradient rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="space-y-1">
              {navItems.map((item, index) => (
                <div key={index}>
                  {item.dropdown ? (
                    <div>
                      <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                        {item.label}
                      </div>
                      {item.dropdown.map((subItem, subIndex) => (
                        <button
                          key={subIndex}
                          onClick={() => {
                            setCurrentSlide(subItem.slide);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full text-left px-6 py-2 text-sm transition-all ${
                            currentSlide === subItem.slide
                              ? 'text-teal-600 bg-teal-50 font-medium'
                              : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                          }`}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setCurrentSlide(item.slide!);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm font-medium transition-all ${
                        currentSlide === item.slide
                          ? 'text-teal-600 bg-teal-50'
                          : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 px-4">
              <button 
                onClick={() => {
                  onOpenAuth('signup');
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-2.5 text-sm font-medium text-white hero-gradient rounded-lg shadow-md"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Slide 1: Title Slide
const TitleSlide = ({ onOpenAuth }: { onOpenAuth: (tab: 'signin' | 'signup') => void }) => (
  <section className="slide-section relative overflow-hidden">
    <div className="absolute inset-0 hero-gradient opacity-10"></div>
    <div className="absolute top-20 left-10 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 float-animation"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 float-animation" style={{ animationDelay: '2s' }}></div>
    
    <div className="max-w-6xl mx-auto text-center relative z-10 pt-16">
      <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full">
        <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
        <span className="text-teal-700 font-medium">Healthcare Innovation Platform</span>
      </div>
      
      <div className="flex justify-center mb-8">
        <div className="w-32 h-32 rounded-3xl hero-gradient flex items-center justify-center shadow-2xl pulse-glow">
          <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h4l3-9 4 18 3-9h4" />
          </svg>
        </div>
      </div>
      
      <h1 className="text-6xl md:text-8xl font-bold mb-6">
        <span className="gradient-text">MediConnect</span>
        <span className="text-gray-800"> Pro</span>
      </h1>
      
      <p className="text-2xl md:text-3xl text-gray-600 mb-8 font-light max-w-3xl mx-auto">
        Streamlining Medical Appointments & Digital Patient Records
      </p>
      
      <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
        An integrated healthcare platform that connects patients with providers seamlessly, 
        reducing wait times and ensuring secure, accessible medical records.
      </p>
      
      <div className="flex flex-wrap justify-center gap-4">
        <button 
          onClick={() => onOpenAuth('signup')}
          className="px-8 py-4 hero-gradient text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2"
        >
          Get Started <ArrowRightIcon />
        </button>
        <button className="px-8 py-4 bg-white text-teal-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all border border-teal-200">
          Watch Demo
        </button>
      </div>
      
      <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
        <div className="text-center">
          <div className="text-4xl font-bold gradient-text">500K+</div>
          <div className="text-gray-500">Patients Served</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold gradient-text">2,000+</div>
          <div className="text-gray-500">Healthcare Providers</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold gradient-text">99.9%</div>
          <div className="text-gray-500">Uptime</div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 2: Problem Statement
const ProblemSlide = () => (
  <section className="slide-section bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full font-medium mb-4">
          The Challenge
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Healthcare is <span className="text-red-500">Broken</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Patients and providers struggle daily with outdated systems that create friction, 
          errors, and frustration across the healthcare journey.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
            <ClockIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Long Wait Times</h3>
          <p className="text-gray-600 mb-4">
            Patients wait an average of 24 days to see a new physician and spend 20+ minutes 
            waiting in offices for scheduled appointments.
          </p>
          <div className="flex items-center gap-2 text-red-500 font-semibold">
            <span className="text-3xl">24</span>
            <span>days average wait</span>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
            <DocumentIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Manual Record Errors</h3>
          <p className="text-gray-600 mb-4">
            Paper-based systems and fragmented digital records lead to medical errors, 
            affecting 1 in 10 patients worldwide.
          </p>
          <div className="flex items-center gap-2 text-orange-500 font-semibold">
            <span className="text-3xl">10%</span>
            <span>patients affected</span>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6">
            <CalendarIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Scheduling Friction</h3>
          <p className="text-gray-600 mb-4">
            Phone tag, limited availability visibility, and no-shows cost the healthcare 
            industry $150B annually in lost revenue.
          </p>
          <div className="flex items-center gap-2 text-yellow-600 font-semibold">
            <span className="text-3xl">$150B</span>
            <span>annual loss</span>
          </div>
        </div>
      </div>
      
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 px-8 py-4 bg-gray-800 text-white rounded-2xl">
          <span className="text-lg">The result?</span>
          <span className="text-xl font-bold">Frustrated patients, burned-out providers, inefficient care</span>
        </div>
      </div>
    </div>
  </section>
);

// Slide 3: The Solution
const SolutionSlide = () => (
  <section className="slide-section">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium mb-4">
          Our Solution
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          <span className="gradient-text">MediConnect Pro</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A unified platform that transforms healthcare delivery through intelligent automation, 
          seamless connectivity, and patient-centered design.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="glass-card rounded-2xl p-8 shadow-xl text-center hover:shadow-2xl transition-all">
          <div className="w-20 h-20 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-6">
            <RocketIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Smart Automation</h3>
          <p className="text-gray-600">
            AI-powered scheduling, automated reminders, and intelligent queue management 
            reduce administrative burden by 60%.
          </p>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl text-center hover:shadow-2xl transition-all">
          <div className="w-20 h-20 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">HIPAA Compliant</h3>
          <p className="text-gray-600">
            End-to-end encryption, secure data storage, and comprehensive audit trails 
            ensure complete regulatory compliance.
          </p>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl text-center hover:shadow-2xl transition-all">
          <div className="w-20 h-20 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-6">
            <UserGroupIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">User-Centric Design</h3>
          <p className="text-gray-600">
            Intuitive interfaces for all ages and tech levels, with accessibility features 
            built-in from the ground up.
          </p>
        </div>
      </div>
      
      <div className="glass-card rounded-3xl p-8 shadow-xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">One Platform, Complete Care</h3>
            <ul className="space-y-4">
              {[
                'Real-time appointment booking with instant confirmation',
                'Centralized digital health records accessible anywhere',
                'Secure messaging between patients and providers',
                'Automated prescription refill requests',
                'Integrated billing and insurance verification',
                'Comprehensive analytics and reporting dashboard'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckIcon />
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl p-1">
              <div className="bg-white rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-8 bg-teal-100 rounded-lg w-3/4"></div>
                  <div className="h-24 bg-teal-50 rounded-lg"></div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-16 bg-cyan-100 rounded-lg"></div>
                    <div className="h-16 bg-teal-100 rounded-lg"></div>
                    <div className="h-16 bg-cyan-100 rounded-lg"></div>
                  </div>
                  <div className="h-12 hero-gradient rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 4: Patient Features
const PatientFeaturesSlide = () => (
  <section className="slide-section bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium mb-4">
          For Patients
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Healthcare at Your <span className="gradient-text">Fingertips</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering patients with intuitive tools to manage their health journey 
          from anywhere, at any time.
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all flex gap-6">
            <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <SearchIcon />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Doctor Search</h3>
              <p className="text-gray-600 mb-3">
                Find the perfect provider with advanced filters for specialty, location, 
                insurance, ratings, and availability.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm">By Specialty</span>
                <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm">By Location</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">By Insurance</span>
              </div>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all flex gap-6">
            <div className="w-14 h-14 bg-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <CalendarIcon />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Real-Time Calendar Booking</h3>
              <p className="text-gray-600 mb-3">
                View live availability and book appointments instantly with automatic 
                confirmation and calendar sync.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span> Available Now
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Limited Slots
                </span>
              </div>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all flex gap-6">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <BellIcon />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Automated Reminders</h3>
              <p className="text-gray-600 mb-3">
                Never miss an appointment with smart reminders via SMS, email, and push 
                notifications at customizable intervals.
              </p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">📱 SMS</span>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">📧 Email</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">🔔 Push</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-gradient-to-br from-teal-400 to-cyan-500 rounded-3xl p-1 shadow-2xl">
            <div className="bg-gray-900 rounded-3xl p-4">
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="bg-teal-600 p-4 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold">Find a Doctor</span>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-white rounded-full opacity-50"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full opacity-50"></div>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 flex items-center gap-2">
                    <SearchIcon />
                    <span className="opacity-75">Search doctors, specialties...</span>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  {[
                    { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', rating: 4.9, available: true },
                    { name: 'Dr. Michael Chen', specialty: 'Dermatologist', rating: 4.8, available: true },
                    { name: 'Dr. Emily Davis', specialty: 'Pediatrician', rating: 4.9, available: false },
                  ].map((doctor, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                        {doctor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{doctor.name}</div>
                        <div className="text-sm text-gray-500">{doctor.specialty}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-500">⭐ {doctor.rating}</div>
                        <span className={`text-xs px-2 py-1 rounded-full ${doctor.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {doctor.available ? 'Available' : 'Busy'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 5: Provider Features
const ProviderFeaturesSlide = () => (
  <section className="slide-section">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-medium mb-4">
          For Healthcare Providers
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Powerful Tools for <span className="gradient-text">Better Care</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Streamline your practice with comprehensive dashboards and secure patient 
          management tools designed for modern healthcare.
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
            <CalendarIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Daily Schedule Dashboard</h3>
          <p className="text-gray-600 mb-6">
            Get a clear overview of your day with an intuitive timeline view, patient details, 
            and appointment status tracking.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between p-2 bg-green-100 rounded-lg">
              <span className="font-medium text-green-700">9:00 AM - John Smith</span>
              <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Confirmed</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-blue-100 rounded-lg">
              <span className="font-medium text-blue-700">10:30 AM - Maria Garcia</span>
              <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">In Progress</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-yellow-100 rounded-lg">
              <span className="font-medium text-yellow-700">2:00 PM - David Lee</span>
              <span className="text-xs bg-yellow-500 text-white px-2 py-1 rounded">Pending</span>
            </div>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
            <DocumentIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Patient History Management</h3>
          <p className="text-gray-600 mb-6">
            Access complete patient histories, including past visits, medications, allergies, 
            and test results in one unified view.
          </p>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">JS</div>
              <div>
                <div className="font-semibold">John Smith</div>
                <div className="text-sm text-gray-500">Patient ID: #12345</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-white p-2 rounded-lg border">
                <span className="text-gray-500">Last Visit</span>
                <div className="font-medium">Jan 15, 2024</div>
              </div>
              <div className="bg-white p-2 rounded-lg border">
                <span className="text-gray-500">Allergies</span>
                <div className="font-medium text-red-500">Penicillin</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
            <LockIcon />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Secure Note-Taking</h3>
          <p className="text-gray-600 mb-6">
            Document clinical observations with encrypted notes, voice-to-text support, 
            and structured templates.
          </p>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-sm text-green-600 font-medium">Encrypted & Secure</span>
            </div>
            <div className="bg-white border rounded-lg p-3 text-sm text-gray-600">
              <div className="font-medium text-gray-800 mb-2">Clinical Notes - 01/20/2024</div>
              <p>Patient presents with mild symptoms. Prescribed treatment plan A...</p>
              <div className="flex gap-2 mt-3">
                <span className="px-2 py-1 bg-teal-100 text-teal-700 rounded text-xs">Template</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Voice Input</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 6: User Journey
const UserJourneySlide = () => {
  const stages = [
    { step: 1, title: 'Registration', description: 'Quick signup with email or SSO. Complete health profile in minutes.', icon: '👤' },
    { step: 2, title: 'Discovery', description: 'Search and filter doctors by specialty, location, and availability.', icon: '🔍' },
    { step: 3, title: 'Booking', description: 'Select time slot, confirm appointment, receive instant confirmation.', icon: '📅' },
    { step: 4, title: 'Consultation', description: 'Attend in-person or virtual visit with complete medical history ready.', icon: '🩺' },
    { step: 5, title: 'Follow-up', description: 'Provide feedback, access records, schedule follow-ups seamlessly.', icon: '⭐' },
  ];

  return (
    <section className="slide-section bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
      <div className="max-w-6xl mx-auto pt-16">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium mb-4">
            User Experience
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            The Patient <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From first registration to post-consultation feedback, experience 
            a seamless healthcare journey at every touchpoint.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-purple-300 via-teal-300 to-cyan-300"></div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {stages.map((stage, index) => (
              <div key={index} className="relative">
                <div className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-3xl relative z-10">
                    {stage.icon}
                  </div>
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-20">
                    {stage.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{stage.title}</h3>
                  <p className="text-sm text-gray-600">{stage.description}</p>
                </div>
                {index < stages.length - 1 && (
                  <div className="hidden md:block absolute top-24 right-0 transform translate-x-1/2 text-teal-400">
                    <ArrowRightIcon />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 glass-card rounded-2xl p-8 shadow-xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">2 min</div>
              <div className="text-gray-600">Average Registration Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">30 sec</div>
              <div className="text-gray-600">To Find a Doctor</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">3 clicks</div>
              <div className="text-gray-600">To Book Appointment</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">4.9/5</div>
              <div className="text-gray-600">User Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Slide 7: Security & Privacy
const SecuritySlide = () => (
  <section className="slide-section bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-teal-500/20 text-teal-400 rounded-full font-medium mb-4">
          Security First
        </span>
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Your Data is <span className="text-teal-400">Protected</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Enterprise-grade security infrastructure ensuring your health information 
          remains confidential and compliant with all regulations.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-center hover:border-teal-500 transition-all">
          <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <ShieldIcon />
          </div>
          <h3 className="text-lg font-bold mb-2">HIPAA Compliant</h3>
          <p className="text-sm text-gray-400">Full compliance with healthcare data regulations</p>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-center hover:border-teal-500 transition-all">
          <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <LockIcon />
          </div>
          <h3 className="text-lg font-bold mb-2">AES-256 Encryption</h3>
          <p className="text-sm text-gray-400">Military-grade encryption for all data</p>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-center hover:border-teal-500 transition-all">
          <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <DocumentIcon />
          </div>
          <h3 className="text-lg font-bold mb-2">SOC 2 Type II</h3>
          <p className="text-sm text-gray-400">Certified security controls and practices</p>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-center hover:border-teal-500 transition-all">
          <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <ChartIcon />
          </div>
          <h3 className="text-lg font-bold mb-2">Audit Trails</h3>
          <p className="text-sm text-gray-400">Complete activity logging and monitoring</p>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">Digital Record-Keeping Standards</h3>
            <ul className="space-y-4">
              {[
                'End-to-end encryption for all patient data',
                'Multi-factor authentication required',
                'Regular security audits and penetration testing',
                'Automated backup with disaster recovery',
                'Role-based access control system',
                'Real-time threat detection and response'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center">
            <div className="w-48 h-48 mx-auto bg-white/10 rounded-full flex items-center justify-center">
              <div className="w-36 h-36 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center pulse-glow">
                  <svg className="w-12 h-12 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="mt-6 text-xl font-semibold">100% Secure Infrastructure</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 8: Interactive Prototype
const PrototypeSlide = () => {
  const [activeTab, setActiveTab] = useState('booking');
  
  return (
    <section className="slide-section">
      <div className="max-w-6xl mx-auto pt-16">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium mb-4">
            Live Demo
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Interactive <span className="gradient-text">Prototype</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the booking and record access flow with our interactive demonstration.
          </p>
        </div>
        
        <div className="glass-card rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('booking')}
              className={`flex-1 py-4 font-semibold transition-all ${activeTab === 'booking' ? 'bg-teal-500 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Appointment Booking
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`flex-1 py-4 font-semibold transition-all ${activeTab === 'records' ? 'bg-teal-500 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Record Access
            </button>
          </div>
          
          <div className="p-8">
            {activeTab === 'booking' && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Book Your Appointment</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Specialty</label>
                      <select className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                        <option>General Medicine</option>
                        <option>Cardiology</option>
                        <option>Dermatology</option>
                        <option>Pediatrics</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                      <input type="date" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Available Times</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM', '4:00 PM', '5:30 PM'].map((time, i) => (
                          <button key={i} className="p-2 border border-gray-300 rounded-lg hover:bg-teal-50 hover:border-teal-500 transition-all text-sm font-medium">
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button className="w-full py-4 hero-gradient text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                      Confirm Booking
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-800 mb-4">Booking Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between p-3 bg-white rounded-lg">
                      <span className="text-gray-600">Doctor</span>
                      <span className="font-medium">Dr. Sarah Johnson</span>
                    </div>
                    <div className="flex justify-between p-3 bg-white rounded-lg">
                      <span className="text-gray-600">Specialty</span>
                      <span className="font-medium">Cardiology</span>
                    </div>
                    <div className="flex justify-between p-3 bg-white rounded-lg">
                      <span className="text-gray-600">Date</span>
                      <span className="font-medium">Jan 25, 2024</span>
                    </div>
                    <div className="flex justify-between p-3 bg-white rounded-lg">
                      <span className="text-gray-600">Time</span>
                      <span className="font-medium">10:30 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'records' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Health Records</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="col-span-1 bg-gray-50 rounded-xl p-4">
                    <h4 className="font-semibold mb-4">Quick Access</h4>
                    <ul className="space-y-2">
                      {['Medical History', 'Lab Results', 'Prescriptions', 'Immunizations', 'Allergies'].map((item, i) => (
                        <li key={i} className="p-3 bg-white rounded-lg hover:bg-teal-50 cursor-pointer transition-all flex items-center gap-2">
                          <DocumentIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-2 space-y-4">
                    <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white">📋</div>
                        <div>
                          <div className="font-semibold">Annual Checkup Results</div>
                          <div className="text-sm text-gray-500">January 15, 2024</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="bg-white p-3 rounded-lg">
                          <div className="text-gray-500">Blood Pressure</div>
                          <div className="font-bold text-green-600">120/80</div>
                        </div>
                        <div className="bg-white p-3 rounded-lg">
                          <div className="text-gray-500">Heart Rate</div>
                          <div className="font-bold text-green-600">72 bpm</div>
                        </div>
                        <div className="bg-white p-3 rounded-lg">
                          <div className="text-gray-500">Cholesterol</div>
                          <div className="font-bold text-yellow-600">195 mg/dL</div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">💊</div>
                        <div>
                          <div className="font-semibold">Current Prescriptions</div>
                          <div className="text-sm text-gray-500">Active medications</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-white border rounded-full text-sm">Lisinopril 10mg</span>
                        <span className="px-3 py-1 bg-white border rounded-full text-sm">Vitamin D 1000IU</span>
                        <span className="px-3 py-1 bg-white border rounded-full text-sm">Metformin 500mg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Slide 9: Impact & Metrics
const ImpactSlide = () => (
  <section className="slide-section bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500 text-white">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full font-medium mb-4">
          Proven Results
        </span>
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Real <span className="text-yellow-300">Impact</span>, Real Metrics
        </h2>
        <p className="text-xl text-white/80 max-w-3xl mx-auto">
          Our platform delivers measurable improvements across key healthcare 
          performance indicators.
        </p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-6 mb-16">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
          <div className="text-6xl font-bold text-yellow-300 mb-2">60%</div>
          <div className="text-lg font-medium mb-2">Reduction in Admin Time</div>
          <p className="text-sm text-white/70">Automated workflows free up staff for patient care</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
          <div className="text-6xl font-bold text-yellow-300 mb-2">45%</div>
          <div className="text-lg font-medium mb-2">Fewer No-Shows</div>
          <p className="text-sm text-white/70">Smart reminders and easy rescheduling</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
          <div className="text-6xl font-bold text-yellow-300 mb-2">95%</div>
          <div className="text-lg font-medium mb-2">Patient Satisfaction</div>
          <p className="text-sm text-white/70">Consistently high ratings across all metrics</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
          <div className="text-6xl font-bold text-yellow-300 mb-2">3x</div>
          <div className="text-lg font-medium mb-2">Faster Check-ins</div>
          <p className="text-sm text-white/70">Digital intake eliminates paperwork</p>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-6">Before MediConnect Pro</h3>
            <ul className="space-y-4">
              {[
                'Average 24-day wait for appointments',
                '35% of appointments result in no-shows',
                'Staff spends 4+ hours on scheduling daily',
                'Paper records prone to loss and errors',
                'Limited patient engagement between visits'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-white/70">
                  <span className="w-6 h-6 bg-red-500/50 rounded-full flex items-center justify-center flex-shrink-0">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6">After MediConnect Pro</h3>
            <ul className="space-y-4">
              {[
                'Same-week appointments available',
                'No-show rate reduced to under 10%',
                'Scheduling takes under 30 minutes daily',
                'Secure digital records with 99.9% uptime',
                'Continuous patient engagement and feedback'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500/50 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 10: Roadmap
const RoadmapSlide = () => (
  <section className="slide-section">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium mb-4">
          What's Next
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Future <span className="gradient-text">Roadmap</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're constantly innovating to bring you the most advanced healthcare 
          technology solutions.
        </p>
      </div>
      
      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-300 via-cyan-400 to-purple-500"></div>
        
        <div className="space-y-12">
          {[
            {
              quarter: 'Q2 2024',
              title: 'Telemedicine Integration',
              description: 'Full video consultation support with screen sharing, virtual waiting rooms, and HD quality calls.',
              status: 'In Progress',
              color: 'teal'
            },
            {
              quarter: 'Q3 2024',
              title: 'AI-Assisted Diagnosis',
              description: 'Machine learning algorithms to help providers with preliminary symptom analysis and treatment suggestions.',
              status: 'Planned',
              color: 'cyan'
            },
            {
              quarter: 'Q4 2024',
              title: 'Wearable Device Integration',
              description: 'Sync with Apple Watch, Fitbit, and other devices for real-time health monitoring and alerts.',
              status: 'Planned',
              color: 'blue'
            },
            {
              quarter: 'Q1 2025',
              title: 'Predictive Health Analytics',
              description: 'Advanced analytics to identify health risks early and recommend preventive care measures.',
              status: 'Research',
              color: 'purple'
            }
          ].map((item, index) => (
            <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className="glass-card rounded-2xl p-6 shadow-xl inline-block">
                  <span className={`inline-block px-3 py-1 bg-${item.color}-100 text-${item.color}-700 rounded-full text-sm font-medium mb-3`}>
                    {item.quarter}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <span className={`inline-flex items-center gap-2 px-3 py-1 ${
                    item.status === 'In Progress' ? 'bg-green-100 text-green-700' :
                    item.status === 'Planned' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  } rounded-full text-sm font-medium`}>
                    <span className={`w-2 h-2 rounded-full ${
                      item.status === 'In Progress' ? 'bg-green-500 animate-pulse' :
                      item.status === 'Planned' ? 'bg-blue-500' :
                      'bg-purple-500'
                    }`}></span>
                    {item.status}
                  </span>
                </div>
              </div>
              <div className="hidden md:flex w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full items-center justify-center text-white font-bold shadow-lg z-10">
                {index + 1}
              </div>
              <div className="flex-1"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Slide 11: Team
const TeamSlide = () => (
  <section className="slide-section bg-gradient-to-br from-gray-50 via-white to-teal-50">
    <div className="max-w-6xl mx-auto pt-16">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium mb-4">
          Our Team
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Meet the <span className="gradient-text">Experts</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A dedicated team of healthcare professionals, engineers, and designers 
          committed to transforming patient care.
        </p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { name: 'Dr. Amanda Chen', role: 'CEO & Co-Founder', specialty: 'Former Chief Medical Officer, 20+ years in healthcare', avatar: '👩‍⚕️' },
          { name: 'Michael Torres', role: 'CTO & Co-Founder', specialty: 'Ex-Google, Healthcare AI specialist', avatar: '👨‍💻' },
          { name: 'Sarah Williams', role: 'Chief Product Officer', specialty: 'Former Apple Health, UX expert', avatar: '👩‍🎨' },
          { name: 'Dr. James Park', role: 'Chief Medical Advisor', specialty: 'Renowned cardiologist and researcher', avatar: '👨‍⚕️' }
        ].map((member, index) => (
          <div key={index} className="glass-card rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all">
            <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center text-5xl mx-auto mb-4">
              {member.avatar}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
            <div className="text-teal-600 font-medium mb-3">{member.role}</div>
            <p className="text-sm text-gray-500">{member.specialty}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 glass-card rounded-2xl p-8 shadow-xl">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">50+</div>
            <div className="text-gray-600">Team Members</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">12</div>
            <div className="text-gray-600">Countries Represented</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">200+</div>
            <div className="text-gray-600">Years Combined Experience</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Slide 12: Contact / CTA
const ContactSlide = () => (
  <section className="slide-section bg-gradient-to-br from-gray-900 via-teal-900 to-gray-900 text-white">
    <div className="max-w-6xl mx-auto pt-16 text-center">
      <div className="mb-12">
        <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-3xl flex items-center justify-center mx-auto mb-8 pulse-glow">
          <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h4l3-9 4 18 3-9h4" />
          </svg>
        </div>
        <h2 className="text-5xl md:text-7xl font-bold mb-6">
          Ready to Transform <br /><span className="text-teal-400">Healthcare?</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
          Join thousands of healthcare providers and millions of patients already 
          experiencing the future of medical care.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2">
            Start Free Trial <ArrowRightIcon />
          </button>
          <button className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-white/20 transition-all border border-white/20">
            Schedule Demo
          </button>
          <button className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-white/20 transition-all border border-white/20">
            Contact Sales
          </button>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Email Us</h3>
          <p className="text-teal-400">hello@mediconnectpro.com</p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Call Us</h3>
          <p className="text-teal-400">1-800-MEDICONNECT</p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Visit Us</h3>
          <p className="text-teal-400">San Francisco, CA</p>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-8">
        <div className="flex flex-wrap justify-center items-center gap-6 text-gray-400 text-sm">
          <span>© 2024 MediConnect Pro. All rights reserved.</span>
          <span>•</span>
          <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:text-teal-400 transition-colors">HIPAA Compliance</a>
        </div>
      </div>
    </div>
  </section>
);

// Auth Page Component
const AuthPage = ({ onClose, initialTab = 'signin' }: { onClose: () => void; initialTab?: 'signin' | 'signup' }) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    userType: 'patient',
    agreeTerms: false
  });
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const baseUrl = 'http://localhost:8080/api/auth';

      if (activeTab === 'signin') {
        const res = await fetch(`${baseUrl}/signin`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        if (!res.ok) {
          const text = await res.text().catch(() => res.statusText);
          throw new Error(text || 'Failed to sign in');
        }

        const data = await res.json();
        localStorage.setItem('user', JSON.stringify(data));
        alert('Sign in successful! Redirecting...');

        if (data.userType && data.userType.toUpperCase() === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/book');
        }
      } else {
        const res = await fetch(`${baseUrl}/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            phone: formData.phone,
            userType: formData.userType.toUpperCase(),
          }),
        });

        if (!res.ok) throw new Error('Failed to sign up');
        // const data = await res.json();
        alert('Account created successfully! (Connected to backend)');
      }

      onClose();
    } catch (err) {
      console.error(err);
      alert('There was a problem contacting the backend. Make sure the Spring Boot server is running on http://localhost:8080.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Auth Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid lg:grid-cols-2">
          {/* Left Side - Branding */}
          <div className="hidden lg:flex flex-col justify-center p-12 hero-gradient text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
              <div className="absolute bottom-20 right-10 w-48 h-48 border-4 border-white rounded-full"></div>
              <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-white rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-8">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h4l3-9 4 18 3-9h4" />
                </svg>
              </div>
              
              <h2 className="text-4xl font-bold mb-4">Welcome to MediConnect Pro</h2>
              <p className="text-xl text-white/80 mb-8">
                Your all-in-one healthcare platform for seamless appointments and secure medical records.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Book appointments in seconds</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Access records anywhere, anytime</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>HIPAA compliant & secure</span>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-white/60 text-sm">Trusted by 500K+ patients and 2,000+ healthcare providers</p>
              </div>
            </div>
          </div>
          
          {/* Right Side - Forms */}
          <div className="p-8 lg:p-12">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center shadow-md">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h4l3-9 4 18 3-9h4" />
                </svg>
              </div>
              <span className="text-xl font-bold gradient-text">MediConnect Pro</span>
            </div>
            
            {/* Tab Switcher */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
              <button
                onClick={() => setActiveTab('signin')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'signin' 
                    ? 'bg-white text-teal-600 shadow-md' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'signup' 
                    ? 'bg-white text-teal-600 shadow-md' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Sign Up
              </button>
            </div>
            
            {activeTab === 'signin' ? (
              /* Sign In Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome back!</h3>
                  <p className="text-gray-600">Sign in to access your healthcare dashboard</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      required
                    />
                    <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full p-4 pl-12 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      required
                    />
                    <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
                    <span className="text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-teal-600 hover:text-teal-700 font-medium">Forgot password?</a>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 hero-gradient text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                  Sign In
                </button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </button>
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" fill="#1877F2" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </button>
                </div>
              </form>
            ) : (
              /* Sign Up Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Create your account</h3>
                  <p className="text-gray-600">Start your healthcare journey with us</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">I am a</label>
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  >
                    <option value="patient">Patient</option>
                    <option value="provider">Healthcare Provider</option>
                    <option value="admin">Healthcare Administrator</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Min. 8 characters"
                      className="w-full p-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 mt-1 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    required
                  />
                  <label className="text-sm text-gray-600">
                    I agree to the <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">Terms of Service</a> and <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">Privacy Policy</a>
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 hero-gradient text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                  Create Account
                </button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or sign up with</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </button>
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" fill="#1877F2" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button type="button" className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');

  const handleOpenAuth = (tab: 'signin' | 'signup') => {
    setAuthTab(tab);
    setShowAuthPage(true);
  };

  const slides = [
    <TitleSlide key="title" onOpenAuth={handleOpenAuth} />,
    <ProblemSlide key="problem" />,
    <SolutionSlide key="solution" />,
    <PatientFeaturesSlide key="patient" />,
    <ProviderFeaturesSlide key="provider" />,
    <UserJourneySlide key="journey" />,
    <SecuritySlide key="security" />,
    <PrototypeSlide key="prototype" />,
    <ImpactSlide key="impact" />,
    <RoadmapSlide key="roadmap" />,
    <TeamSlide key="team" />,
    <ContactSlide key="contact" />
  ];

  return (
    <div className="min-h-screen">
      <Navigation 
        currentSlide={currentSlide} 
        setCurrentSlide={setCurrentSlide} 
        onOpenAuth={handleOpenAuth}
      />
      
      <main>
        {slides[currentSlide]}
      </main>

      {showAuthPage && (
        <AuthPage 
          onClose={() => setShowAuthPage(false)} 
          initialTab={authTab}
        />
      )}
    </div>
  );
}

U P D A T E   a p p o i n t m e n t s   S E T   p r o v i d e r _ i d   =   ( S E L E C T   u s e r _ i d   F R O M   p r o v i d e r s   W H E R E   p r o v i d e r s . i d   =   a p p o i n t m e n t s . p r o v i d e r _ i d )   W H E R E   p r o v i d e r _ i d   I N   ( S E L E C T   i d   F R O M   p r o v i d e r s ) ; 
 
 - -   T e s t   d a t a   f o r   p r o v i d e r s   a n d   a p p o i n t m e n t s 
 
 I N S E R T   I N T O   u s e r s   ( i d ,   f i r s t _ n a m e ,   l a s t _ n a m e ,   e m a i l ,   p a s s w o r d _ h a s h ,   p h o n e ,   u s e r _ t y p e )   V A L U E S   ( 1 ,   ' D o c t o r ' ,   ' S t r a n g e ' ,   ' d o c t o r 1 @ e x a m p l e . c o m ' ,   ' ' ,   ' 1 2 3 4 5 6 7 8 9 0 ' ,   ' P R O V I D E R ' ) ; 
 
 I N S E R T   I N T O   u s e r s   ( i d ,   f i r s t _ n a m e ,   l a s t _ n a m e ,   e m a i l ,   p a s s w o r d _ h a s h ,   p h o n e ,   u s e r _ t y p e )   V A L U E S   ( 2 ,   ' D o c t o r ' ,   ' S t r a n g e ' ,   ' d o c t o r 2 @ e x a m p l e . c o m ' ,   ' ' ,   ' 1 2 3 4 5 6 7 8 9 1 ' ,   ' P R O V I D E R ' ) ; 
 
 I N S E R T   I N T O   u s e r s   ( i d ,   f i r s t _ n a m e ,   l a s t _ n a m e ,   e m a i l ,   p a s s w o r d _ h a s h ,   p h o n e ,   u s e r _ t y p e )   V A L U E S   ( 3 ,   ' J o h n ' ,   ' D o e ' ,   ' p a t i e n t @ e x a m p l e . c o m ' ,   ' ' ,   ' 1 2 3 4 5 6 7 8 9 2 ' ,   ' P A T I E N T ' ) ; 
 
 I N S E R T   I N T O   p r o v i d e r s   ( i d ,   u s e r _ i d ,   n a m e ,   e m a i l ,   s p e c i a l t y ,   d e p a r t m e n t ,   e x p e r i e n c e )   V A L U E S   ( 1 ,   1 ,   ' D o c t o r   S t r a n g e ' ,   ' d o c t o r 1 @ e x a m p l e . c o m ' ,   ' N e u r o s u r g e r y ' ,   ' N e u r o l o g y ' ,   ' 1 0   y e a r s ' ) ; 
 
 I N S E R T   I N T O   p r o v i d e r s   ( i d ,   u s e r _ i d ,   n a m e ,   e m a i l ,   s p e c i a l t y ,   d e p a r t m e n t ,   e x p e r i e n c e )   V A L U E S   ( 2 ,   2 ,   ' D o c t o r   S t r a n g e ' ,   ' d o c t o r 2 @ e x a m p l e . c o m ' ,   ' C a r d i o l o g y ' ,   ' C a r d i o l o g y ' ,   ' 8   y e a r s ' ) ; 
 
 I N S E R T   I N T O   a p p o i n t m e n t s   ( i d ,   p a t i e n t _ i d ,   p r o v i d e r _ i d ,   s t a r t _ t i m e ,   e n d _ t i m e ,   s t a t u s ,   n o t e s )   V A L U E S   ( 1 ,   3 ,   1 ,   ' 2 0 2 6 - 0 3 - 1 5   1 0 : 0 0 : 0 0 ' ,   ' 2 0 2 6 - 0 3 - 1 5   1 1 : 0 0 : 0 0 ' ,   ' C O N F I R M E D ' ,   ' R e g u l a r   c h e c k u p ' ) ; 
 
 I N S E R T   I N T O   a p p o i n t m e n t s   ( i d ,   p a t i e n t _ i d ,   p r o v i d e r _ i d ,   s t a r t _ t i m e ,   e n d _ t i m e ,   s t a t u s ,   n o t e s )   V A L U E S   ( 2 ,   3 ,   2 ,   ' 2 0 2 6 - 0 3 - 1 5   1 4 : 0 0 : 0 0 ' ,   ' 2 0 2 6 - 0 3 - 1 5   1 5 : 0 0 : 0 0 ' ,   ' C O N F I R M E D ' ,   ' F o l l o w - u p   v i s i t ' ) ; 
 
 
