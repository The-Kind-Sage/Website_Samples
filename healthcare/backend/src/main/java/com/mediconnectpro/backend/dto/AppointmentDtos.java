package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.Appointment;
import lombok.Data;

import java.time.LocalDateTime;

public class AppointmentDtos {

    @Data
    public static class CreateAppointmentRequest {
        private Long patientId;
        private Long providerId;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private String notes;
    }

    @Data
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
