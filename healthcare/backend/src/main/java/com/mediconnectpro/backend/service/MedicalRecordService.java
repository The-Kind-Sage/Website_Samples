package com.mediconnectpro.backend.service;

import com.mediconnectpro.backend.dto.MedicalRecordDtos;
import com.mediconnectpro.backend.model.MedicalRecord;
import com.mediconnectpro.backend.model.User;
import com.mediconnectpro.backend.repository.MedicalRecordRepository;
import com.mediconnectpro.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository recordRepository;
    private final UserRepository userRepository;

    public MedicalRecordService(MedicalRecordRepository recordRepository, UserRepository userRepository) {
        this.recordRepository = recordRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public MedicalRecordDtos.MedicalRecordResponse create(MedicalRecordDtos.CreateOrUpdateRequest req) {
        User patient = userRepository.findById(req.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        User doctor = userRepository.findById(req.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found"));

        MedicalRecord r = new MedicalRecord();
        r.setPatient(patient);
        r.setDoctor(doctor);
        r.setDiagnosis(req.getDiagnosis());
        r.setPrescription(req.getPrescription());
        r.setNotes(req.getNotes());
        r.setBloodPressure(req.getBloodPressure());
        r.setHeartRate(req.getHeartRate());
        r.setTemperature(req.getTemperature());
        r.setWeight(req.getWeight());
        r.setCreatedAt(LocalDateTime.now());

        recordRepository.save(r);
        return MedicalRecordDtos.MedicalRecordResponse.fromEntity(r);
    }

    @Transactional
    public MedicalRecordDtos.MedicalRecordResponse update(Long id, MedicalRecordDtos.CreateOrUpdateRequest req) {
        MedicalRecord r = recordRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Record not found"));

        if (req.getDiagnosis() != null) r.setDiagnosis(req.getDiagnosis());
        if (req.getPrescription() != null) r.setPrescription(req.getPrescription());
        if (req.getNotes() != null) r.setNotes(req.getNotes());
        if (req.getBloodPressure() != null) r.setBloodPressure(req.getBloodPressure());
        if (req.getHeartRate() != null) r.setHeartRate(req.getHeartRate());
        if (req.getTemperature() != null) r.setTemperature(req.getTemperature());
        if (req.getWeight() != null) r.setWeight(req.getWeight());

        r.setUpdatedAt(LocalDateTime.now());

        recordRepository.save(r);
        return MedicalRecordDtos.MedicalRecordResponse.fromEntity(r);
    }

    public List<MedicalRecordDtos.MedicalRecordResponse> byPatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        return recordRepository.findByPatient(patient).stream()
                .map(MedicalRecordDtos.MedicalRecordResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<MedicalRecordDtos.MedicalRecordResponse> byDoctor(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found"));
        return recordRepository.findByDoctor(doctor).stream()
                .map(MedicalRecordDtos.MedicalRecordResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public MedicalRecordDtos.MedicalRecordResponse get(Long id) {
        return recordRepository.findById(id)
                .map(MedicalRecordDtos.MedicalRecordResponse::fromEntity)
                .orElseThrow(() -> new IllegalArgumentException("Record not found"));
    }
}