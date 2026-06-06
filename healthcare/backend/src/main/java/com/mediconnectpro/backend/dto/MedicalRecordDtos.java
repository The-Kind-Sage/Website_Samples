package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.MedicalRecord;

import java.time.LocalDateTime;

public class MedicalRecordDtos {

    public static class CreateOrUpdateRequest {
        private Long patientId;
        private Long doctorId;
        private String diagnosis;
        private String prescription;
        private String notes;
        private String bloodPressure;
        private String heartRate;
        private String temperature;
        private String weight;

        public Long getPatientId() { return patientId; }
        public void setPatientId(Long patientId) { this.patientId = patientId; }

        public Long getDoctorId() { return doctorId; }
        public void setDoctorId(Long doctorId) { this.doctorId = doctorId; }

        public String getDiagnosis() { return diagnosis; }
        public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }

        public String getPrescription() { return prescription; }
        public void setPrescription(String prescription) { this.prescription = prescription; }

        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }

        public String getBloodPressure() { return bloodPressure; }
        public void setBloodPressure(String bloodPressure) { this.bloodPressure = bloodPressure; }

        public String getHeartRate() { return heartRate; }
        public void setHeartRate(String heartRate) { this.heartRate = heartRate; }

        public String getTemperature() { return temperature; }
        public void setTemperature(String temperature) { this.temperature = temperature; }

        public String getWeight() { return weight; }
        public void setWeight(String weight) { this.weight = weight; }
    }

    public static class MedicalRecordResponse {
        private Long id;
        private Long patientId;
        private String patientName;
        private Long doctorId;
        private String doctorName;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        private String diagnosis;
        private String prescription;
        private String notes;
        private String bloodPressure;
        private String heartRate;
        private String temperature;
        private String weight;

        public Long getId() { return id; }
        public Long getPatientId() { return patientId; }
        public String getPatientName() { return patientName; }
        public Long getDoctorId() { return doctorId; }
        public String getDoctorName() { return doctorName; }
        public LocalDateTime getCreatedAt() { return createdAt; }
        public LocalDateTime getUpdatedAt() { return updatedAt; }
        public String getDiagnosis() { return diagnosis; }
        public String getPrescription() { return prescription; }
        public String getNotes() { return notes; }
        public String getBloodPressure() { return bloodPressure; }
        public String getHeartRate() { return heartRate; }
        public String getTemperature() { return temperature; }
        public String getWeight() { return weight; }

        public static MedicalRecordResponse fromEntity(MedicalRecord r) {
            MedicalRecordResponse dto = new MedicalRecordResponse();
            dto.id = r.getId();
            dto.patientId = r.getPatient().getId();
            dto.patientName = r.getPatient().getFirstName() + " " + r.getPatient().getLastName();
            dto.doctorId = r.getDoctor().getId();
            dto.doctorName = r.getDoctor().getFirstName() + " " + r.getDoctor().getLastName();
            dto.createdAt = r.getCreatedAt();
            dto.updatedAt = r.getUpdatedAt();
            dto.diagnosis = r.getDiagnosis();
            dto.prescription = r.getPrescription();
            dto.notes = r.getNotes();
            dto.bloodPressure = r.getBloodPressure();
            dto.heartRate = r.getHeartRate();
            dto.temperature = r.getTemperature();
            dto.weight = r.getWeight();
            return dto;
        }
    }
}