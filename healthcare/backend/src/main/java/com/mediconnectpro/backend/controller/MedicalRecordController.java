package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.dto.MedicalRecordDtos;
import com.mediconnectpro.backend.service.MedicalRecordService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class MedicalRecordController {

    private final MedicalRecordService service;

    public MedicalRecordController(MedicalRecordService service) {
        this.service = service;
    }

    // Doctor: create medical report
    @PostMapping
    public ResponseEntity<MedicalRecordDtos.MedicalRecordResponse> create(
            @Valid @RequestBody MedicalRecordDtos.CreateOrUpdateRequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    // Doctor/Admin: update medical report
    @PutMapping("/{id}")
    public ResponseEntity<MedicalRecordDtos.MedicalRecordResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody MedicalRecordDtos.CreateOrUpdateRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    // Patient & Doctor: view patient's medical reports
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalRecordDtos.MedicalRecordResponse>> byPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(service.byPatient(patientId));
    }

    // Doctor: view own created medical reports
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<MedicalRecordDtos.MedicalRecordResponse>> byDoctor(@PathVariable Long doctorId) {
        return ResponseEntity.ok(service.byDoctor(doctorId));
    }

    // Admin/Doctor: single record
    @GetMapping("/{id}")
    public ResponseEntity<MedicalRecordDtos.MedicalRecordResponse> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.get(id));
    }
}