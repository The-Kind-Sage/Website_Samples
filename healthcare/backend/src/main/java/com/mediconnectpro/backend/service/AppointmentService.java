package com.mediconnectpro.backend.service;

import com.mediconnectpro.backend.dto.AppointmentDtos;
import com.mediconnectpro.backend.model.Appointment;
import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.AppointmentRepository;
import com.mediconnectpro.backend.repository.ProviderRepository;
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
    private final ProviderRepository providerRepository;

    public AppointmentService(AppointmentRepository appointmentRepository, UserRepository userRepository, ProviderRepository providerRepository) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
        this.providerRepository = providerRepository;
    }

    // =========================
    // CREATE APPOINTMENT
    // =========================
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

        // NEW appointments always start as PENDING
        // (You can also rely on the default value in Appointment entity)
        appointment.setStatus(Appointment.Status.PENDING);

        appointmentRepository.save(appointment);
        return createAppointmentResponse(appointment);
    }

    // =========================
    // QUERY METHODS
    // =========================
    public List<AppointmentDtos.AppointmentResponse> all() {
        return appointmentRepository.findAll().stream()
                .map(this::createAppointmentResponse)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byPatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return appointmentRepository.findByPatient(patient).stream()
                .map(this::createAppointmentResponse)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> byProvider(Long providerId) {
        User provider = userRepository.findById(providerId)
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProvider(provider).stream()
                .map(this::createAppointmentResponse)
                .collect(Collectors.toList());
    }

    public List<AppointmentDtos.AppointmentResponse> providerAvailability(Long providerId, LocalDateTime from, LocalDateTime to) {
        User provider = userRepository.findById(providerId)
                .orElseThrow(() -> new IllegalArgumentException("Provider not found"));
        return appointmentRepository.findByProviderAndStartTimeBetween(provider, from, to).stream()
                .map(this::createAppointmentResponse)
                .collect(Collectors.toList());
    }

    // Handle provider ID from providers table (if needed)
    public List<AppointmentDtos.AppointmentResponse> byProviderId(Long providerId) {
        return appointmentRepository.findAll().stream()
                .filter(apt -> apt.getProvider() != null && apt.getProvider().getId().equals(providerId))
                .map(this::createAppointmentResponse)
                .collect(Collectors.toList());
    }

    // =========================
    // STATUS UPDATE (ADMIN/DOCTOR)
    // =========================
    @Transactional
    public AppointmentDtos.AppointmentResponse updateStatus(Long id, String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));

        // Convert String -> Enum safely (you added fromString in Appointment.Status)
        Appointment.Status statusEnum = Appointment.Status.fromString(status);
        appointment.setStatus(statusEnum);

        Appointment updated = appointmentRepository.save(appointment);
        return createAppointmentResponse(updated);
    }

    // =========================
    // DELETE
    // =========================
    @Transactional
    public void delete(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new IllegalArgumentException("Appointment not found with id: " + id);
        }
        appointmentRepository.deleteById(id);
    }

    // =========================
    // GET BY ID
    // =========================
    public AppointmentDtos.AppointmentResponse getById(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));
        return createAppointmentResponse(appointment);
    }

    // =========================
    // UPDATE (EXCLUDING STATUS)
    // =========================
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

        // ❌ We do NOT read status from request here because CreateAppointmentRequest has no status field.
        // Status is managed via updateStatus(...) or reschedule(...)

        Appointment updated = appointmentRepository.save(appointment);
        return createAppointmentResponse(updated);
    }

    // =========================
    // RESCHEDULE (PATIENT)
    // =========================
    @Transactional
    public AppointmentDtos.AppointmentResponse reschedule(Long id, LocalDateTime start, LocalDateTime end) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + id));

        appointment.setStartTime(start);
        appointment.setEndTime(end);
        // After reschedule, set status back to PENDING
        appointment.setStatus(Appointment.Status.PENDING);

        appointmentRepository.save(appointment);
        return createAppointmentResponse(appointment);
    }

    // =========================
    // HELPER METHODS
    // =========================
    private AppointmentDtos.AppointmentResponse createAppointmentResponse(Appointment appointment) {
        AppointmentDtos.AppointmentResponse response = new AppointmentDtos.AppointmentResponse();
        response.setId(appointment.getId());
        response.setPatientId(appointment.getPatient().getId());
        response.setPatientName(appointment.getPatient().getFirstName() + " " + appointment.getPatient().getLastName());
        response.setProviderId(appointment.getProvider().getId());
        
        // Get provider name from Provider table instead of User table
        String providerName = providerRepository.findAll().stream()
                .filter(p -> p.getUserId() != null && p.getUserId().equals(appointment.getProvider().getId()))
                .map(p -> p.getName())
                .findFirst()
                .orElse(appointment.getProvider().getFirstName() + " " + appointment.getProvider().getLastName());
        
        response.setProviderName(providerName);
        response.setStartTime(appointment.getStartTime());
        response.setEndTime(appointment.getEndTime());
        response.setStatus(appointment.getStatus().name());
        response.setNotes(appointment.getNotes());
        return response;
    }
}