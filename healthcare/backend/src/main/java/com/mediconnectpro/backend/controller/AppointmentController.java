package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.dto.AppointmentDtos;
import com.mediconnectpro.backend.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    public ResponseEntity<AppointmentDtos.AppointmentResponse> create(
            @Valid @RequestBody AppointmentDtos.CreateAppointmentRequest request) {
        return ResponseEntity.ok(appointmentService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> all() {
        return ResponseEntity.ok(appointmentService.all());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AppointmentDtos.AppointmentResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.getById(id));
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
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return ResponseEntity.ok(appointmentService.providerAvailability(providerId, from, to));
    }

    /**
     * Update appointment status
     * PUT /api/appointments/{id}/status
     * Body: { "status": "Confirmed" }
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<AppointmentDtos.AppointmentResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> statusUpdate) {
        String newStatus = statusUpdate.get("status");
        System.out.println("Updating appointment " + id + " status to: " + newStatus);
        return ResponseEntity.ok(appointmentService.updateStatus(id, newStatus));
    }

    /**
     * Delete an appointment
     * DELETE /api/appointments/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        System.out.println("Deleting appointment: " + id);
        appointmentService.delete(id);
        return ResponseEntity.noContent().build();
    }


// Add this new endpoint
@GetMapping("/by-provider/{providerId}")
public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> byProviderId(@PathVariable Long providerId) {
    return ResponseEntity.ok(appointmentService.byProviderId(providerId));
}


@PutMapping("/{id}/reschedule")
public ResponseEntity<AppointmentDtos.AppointmentResponse> reschedule(
        @PathVariable Long id,
        @RequestBody AppointmentDtos.RescheduleRequest request) {
    return ResponseEntity.ok(
            appointmentService.reschedule(id, request.getStartTime(), request.getEndTime())
    );
}
}

