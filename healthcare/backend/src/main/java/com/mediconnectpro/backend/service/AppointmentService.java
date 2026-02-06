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
