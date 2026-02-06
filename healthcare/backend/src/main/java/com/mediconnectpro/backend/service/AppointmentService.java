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
        User patient = userRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        User provider = userRepository.findById(request.getProviderId())
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setProvider(provider);
        appointment.setStartTime(request.getStartTime());
        appointment.setEndTime(request.getEndTime());
        appointment.setNotes(request.getNotes());
        
        // ✅ Convert String to Enum, default to PENDING
        appointment.setStatus(Appointment.Status.fromString(request.getStatus()));

        appointmentRepository.save(appointment);
        return AppointmentDtos.AppointmentResponse.fromEntity(appointment);
    }

    public List<AppointmentDtos.AppointmentResponse> all() {
        return appointmentRepository.findAll().stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byPatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return appointmentRepository.findByPatient(patient).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byProvider(Long providerId) {
        User provider = userRepository.findById(providerId)
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProvider(provider).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> providerAvailability(Long providerId, LocalDateTime from, LocalDateTime to) {
        User provider = userRepository.findById(providerId)
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProviderAndStartTimeBetween(provider, from, to).stream()
                .map(AppointmentDtos.AppointmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    // ========== NEW METHODS FOR ADMIN DASHBOARD ==========

    /**
     * Update appointment status
     * @param id Appointment ID
     * @param status New status as String (converted to Enum)
     * @return Updated appointment response
     */
    @Transactional
    public AppointmentDtos.AppointmentResponse updateStatus(Long id, String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));
        
        // ✅ Convert String to Enum
        Appointment.Status statusEnum = Appointment.Status.fromString(status);
        appointment.setStatus(statusEnum);
        
        Appointment updated = appointmentRepository.save(appointment);
        return AppointmentDtos.AppointmentResponse.fromEntity(updated);
    }

    /**
     * Delete an appointment by ID
     * @param id Appointment ID to delete
     */
    @Transactional
    public void delete(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new IllegalArgumentException("Appointment not found with id: " + id);
        }
        appointmentRepository.deleteById(id);
    }

    /**
     * Get a single appointment by ID
     * @param id Appointment ID
     * @return Appointment response
     */
    public AppointmentDtos.AppointmentResponse getById(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));
        return AppointmentDtos.AppointmentResponse.fromEntity(appointment);
    }

    /**
     * Update an appointment
     * @param id Appointment ID
     * @param request Update request
     * @return Updated appointment response
     */
    @Transactional
    public AppointmentDtos.AppointmentResponse update(Long id, AppointmentDtos.CreateAppointmentRequest request) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));

        if (request.getPatientId() != null) {
            User patient = userRepository.findById(request.getPatientId())
                    .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
            appointment.setPatient(patient);
        }

        if (request.getProviderId() != null) {
            User provider = userRepository.findById(request.getProviderId())
                    .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
            appointment.setProvider(provider);
        }

        if (request.getStartTime() != null) {
            appointment.setStartTime(request.getStartTime());
        }

        if (request.getEndTime() != null) {
            appointment.setEndTime(request.getEndTime());
        }

        if (request.getNotes() != null) {
            appointment.setNotes(request.getNotes());
        }

        if (request.getStatus() != null) {
            // ✅ Convert String to Enum
            appointment.setStatus(Appointment.Status.fromString(request.getStatus()));
        }

        Appointment updated = appointmentRepository.save(appointment);
        return AppointmentDtos.AppointmentResponse.fromEntity(updated);
    }
}