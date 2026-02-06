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
