package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.Appointment;

import java.time.LocalDateTime;

public class AppointmentDtos {

    public static class CreateAppointmentRequest {
        private Long patientId;
        private Long providerId;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private String notes;
        private String status = "Pending"; // Default status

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

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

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

        // Getters
        public Long getId() { return id; }
        public Long getPatientId() { return patientId; }
        public String getPatientName() { return patientName; }
        public Long getProviderId() { return providerId; }
        public String getProviderName() { return providerName; }
        public LocalDateTime getStartTime() { return startTime; }
        public LocalDateTime getEndTime() { return endTime; }
        public String getStatus() { return status; }
        public String getNotes() { return notes; }

        // Setters
        public void setId(Long id) { this.id = id; }
        public void setPatientId(Long patientId) { this.patientId = patientId; }
        public void setPatientName(String patientName) { this.patientName = patientName; }
        public void setProviderId(Long providerId) { this.providerId = providerId; }
        public void setProviderName(String providerName) { this.providerName = providerName; }
        public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
        public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
        public void setStatus(String status) { this.status = status; }
        public void setNotes(String notes) { this.notes = notes; }

        /**
         * Convert Appointment entity to AppointmentResponse DTO
         * ✅ Handles Enum status and null values safely
         */
        public static AppointmentResponse fromEntity(Appointment a) {
            AppointmentResponse r = new AppointmentResponse();
            r.id = a.getId();
            
            // Patient info with null safety
            if (a.getPatient() != null) {
                r.patientId = a.getPatient().getId();
                String firstName = a.getPatient().getFirstName() != null ? a.getPatient().getFirstName() : "";
                String lastName = a.getPatient().getLastName() != null ? a.getPatient().getLastName() : "";
                r.patientName = (firstName + " " + lastName).trim();
                if (r.patientName.isEmpty()) {
                    r.patientName = "Patient #" + r.patientId;
                }
            } else {
                r.patientId = null;
                r.patientName = "Unknown Patient";
            }
            
            // Provider info with null safety
            if (a.getProvider() != null) {
                r.providerId = a.getProvider().getId();
                String firstName = a.getProvider().getFirstName() != null ? a.getProvider().getFirstName() : "";
                String lastName = a.getProvider().getLastName() != null ? a.getProvider().getLastName() : "";
                r.providerName = (firstName + " " + lastName).trim();
                if (r.providerName.isEmpty()) {
                    r.providerName = "Provider #" + r.providerId;
                }
            } else {
                r.providerId = null;
                r.providerName = "Unknown Provider";
            }
            
            r.startTime = a.getStartTime();
            r.endTime = a.getEndTime();
            
            // ✅ Convert Enum to String with display name
            if (a.getStatus() != null) {
                r.status = a.getStatus().getDisplayName(); // "Pending" instead of "PENDING"
            } else {
                r.status = "Pending";
            }
            
            r.notes = a.getNotes();
            
            return r;
        }
    }
}