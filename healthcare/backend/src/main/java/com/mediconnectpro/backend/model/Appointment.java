package com.mediconnectpro.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private User patient;

    @ManyToOne(optional = false)
    private User provider;

    @NotNull
    @FutureOrPresent
    private LocalDateTime startTime;

    @NotNull
    @FutureOrPresent
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20, nullable = false)
    private Status status = Status.PENDING; // ✅ Changed default to PENDING

    private String notes;

    public Appointment() {}

    public Appointment(Long id, User patient, User provider, LocalDateTime startTime, LocalDateTime endTime, Status status, String notes) {
        this.id = id;
        this.patient = patient;
        this.provider = provider;
        this.startTime = startTime;
        this.endTime = endTime;
        this.status = status != null ? status : Status.PENDING;
        this.notes = notes;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getPatient() { return patient; }
    public void setPatient(User patient) { this.patient = patient; }

    public User getProvider() { return provider; }
    public void setProvider(User provider) { this.provider = provider; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    // ✅ Status Enum with proper capitalization
    public enum Status {
        PENDING("Pending"),
        CONFIRMED("Confirmed"),
        COMPLETED("Completed"),
        CANCELLED("Cancelled");

        private final String displayName;

        Status(String displayName) {
            this.displayName = displayName;
        }

        public String getDisplayName() {
            return displayName;
        }

        /**
         * Convert string to Status enum (case-insensitive)
         */
        public static Status fromString(String value) {
            if (value == null) {
                return PENDING;
            }
            try {
                return Status.valueOf(value.toUpperCase());
            } catch (IllegalArgumentException e) {
                // If invalid value, return PENDING as default
                return PENDING;
            }
        }
    }
}