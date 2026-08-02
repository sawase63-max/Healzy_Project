package com.example.demo.controller;

import com.example.demo.dto.AppointmentRequestDto;
import com.example.demo.entity.Doctor;
import com.example.demo.entity.Patient;
import com.example.demo.repository.DoctorRepository;
import com.example.demo.repository.PatientRepository;
import com.example.demo.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/appointment")
@CrossOrigin("*")
public class AppointmentController {

    @Autowired
    PatientRepository patientRepository;

    @Autowired
    DoctorRepository doctorRepository;

    @Autowired
    AppointmentService appointmentService;

    @PostMapping("/patientRequests")
    public ResponseEntity<?> requestAppointment(@RequestBody AppointmentRequestDto dto, Authentication authentication)
    {

        String email = authentication.getName();

        Patient patient =
                patientRepository.findByEmail(email)
                        .orElseThrow();

        return ResponseEntity.ok(appointmentService.bookAppointment(dto,patient));
    }


    @GetMapping("/pending")
    public ResponseEntity<?> getPendingAppointments(Authentication authentication) {

        String email = authentication.getName();

        Doctor doctor = doctorRepository
                .findByEmail(email)
                .orElseThrow();

        return ResponseEntity.ok(appointmentService.getPendingAppointments(doctor.getId()));
    }


    @PutMapping("/accept/{id}")
    public ResponseEntity<?> acceptAppointment(
            @PathVariable UUID id){

        return ResponseEntity.ok(
                appointmentService.acceptAppointment(id)
        );
    }


    @GetMapping("/confirmed")
    public ResponseEntity<?> getConfirmedAppointments(Authentication authentication){

        String email = authentication.getName();

        Doctor doctor =
                doctorRepository.findByEmail(email)
                        .orElseThrow();

        return ResponseEntity.ok(
                appointmentService.getConfirmedAppointments(
                        doctor.getId()
                )
        );
    }
}