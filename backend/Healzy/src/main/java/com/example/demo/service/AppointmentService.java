package com.example.demo.service;

import com.example.demo.dto.AppointmentRequestDto;
import com.example.demo.entity.Appointment;
import com.example.demo.entity.Doctor;
import com.example.demo.entity.Patient;
import com.example.demo.enums.AppointmentStatus;
import com.example.demo.repository.AppointmentRepository;
import com.example.demo.repository.DoctorRepository;
import com.example.demo.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    public Appointment bookAppointment(AppointmentRequestDto dto,Patient patient) {

        Doctor doctor =
                doctorRepository.findById(dto.getDoctorId())
                        .orElseThrow();

        Appointment appointment =
                new Appointment();

        appointment.setDoctor(doctor);

        appointment.setPatient(patient);

        appointment.setDisease(dto.getDisease());

        appointment.setSymptoms(dto.getSymptoms());

        appointment.setNotes(dto.getNotes());

        appointment.setAppointmentDate(dto.getAppointmentDate());

        appointment.setAppointmentTime(dto.getAppointmentTime());

        appointment.setMode(dto.getMode());

        appointment.setStatus(AppointmentStatus.PENDING);

        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getPendingAppointments(UUID doctorId){

        return appointmentRepository
                .findByDoctorIdAndStatus(
                        doctorId,
                        AppointmentStatus.PENDING
                );
    }

    public Appointment acceptAppointment(UUID appointmentId){

        Appointment appointment =
                appointmentRepository
                        .findById(appointmentId)
                        .orElseThrow();

        appointment.setStatus(
                AppointmentStatus.CONFIRMED
        );

        return appointmentRepository.save(
                appointment
        );
    }


    public List<Appointment> getConfirmedAppointments(UUID doctorId){

        return appointmentRepository
                .findByDoctorIdAndStatus(
                        doctorId,
                        AppointmentStatus.CONFIRMED
                );
    }

}
