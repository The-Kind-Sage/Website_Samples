package com.mediconnectpro.backend.controller;

import com.mediconnectpro.backend.dto.ReportDtos;
import com.mediconnectpro.backend.model.Appointment;
import com.mediconnectpro.backend.model.User;                // ✅ IMPORTANT IMPORT
import com.mediconnectpro.backend.repository.AppointmentRepository;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class ReportController {

    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;

    public ReportController(UserRepository userRepository, AppointmentRepository appointmentRepository) {
        this.userRepository = userRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping("/summary")
    public ResponseEntity<ReportDtos.Summary> getSummary() {
        ReportDtos.Summary summary = new ReportDtos.Summary();

        // ✅ Use enum-based repository method
        long totalPatients = userRepository.findByUserType(User.UserType.PATIENT).size();
        long totalDoctors = userRepository.findByUserType(User.UserType.PROVIDER).size();
        // If you also have a separate DOCTOR enum value, you can add:
        // + userRepository.findByUserType(User.UserType.DOCTOR).size();

        summary.setTotalPatients(totalPatients);
        summary.setTotalDoctors(totalDoctors);
        summary.setTotalAppointments(appointmentRepository.count());
        summary.setCompletedAppointments(appointmentRepository.countByStatus(Appointment.Status.COMPLETED));
        summary.setCancelledAppointments(appointmentRepository.countByStatus(Appointment.Status.CANCELLED));

        return ResponseEntity.ok(summary);
    }
}