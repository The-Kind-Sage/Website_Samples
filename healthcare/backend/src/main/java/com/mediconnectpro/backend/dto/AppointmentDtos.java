package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.Appointment;

import java.time.LocalDateTime;

public class AppointmentDtos {

    // =========================
    // CREATE REQUEST
    // =========================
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

    // =========================
    // RESCHEDULE REQUEST (NEW)
    // =========================
    public static class RescheduleRequest {
        private LocalDateTime startTime;
        private LocalDateTime endTime;

        public LocalDateTime getStartTime() { return startTime; }
        public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

        public LocalDateTime getEndTime() { return endTime; }
        public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    }

    // =========================
    // RESPONSE DTO
    // =========================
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
        public void setId(Long id) { this.id = id; }
        public Long getPatientId() { return patientId; }
        public void setPatientId(Long patientId) { this.patientId = patientId; }
        public String getPatientName() { return patientName; }
        public void setPatientName(String patientName) { this.patientName = patientName; }
        public Long getProviderId() { return providerId; }
        public void setProviderId(Long providerId) { this.providerId = providerId; }
        public String getProviderName() { return providerName; }
        public void setProviderName(String providerName) { this.providerName = providerName; }
        public LocalDateTime getStartTime() { return startTime; }
        public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
        public LocalDateTime getEndTime() { return endTime; }
        public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }

        public static AppointmentResponse fromEntity(Appointment a) {
            AppointmentResponse r = new AppointmentResponse();
            r.id = a.getId();
            r.patientId = a.getPatient().getId();
            r.patientName = a.getPatient().getFirstName() + " " + a.getPatient().getLastName();
            r.providerId = a.getProvider().getId();
            r.providerName = a.getProvider().getFirstName() + " " + a.getProvider().getLastName();
            r.startTime = a.getStartTime();
            r.endTime = a.getEndTime();
            // Appointment.Status is an enum
            r.status = a.getStatus() != null ? a.getStatus().name() : "PENDING";
            r.notes = a.getNotes();
            return r;
        }
    }
}