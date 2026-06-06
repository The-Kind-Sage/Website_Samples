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
    long countByStatus(Appointment.Status status);
}
