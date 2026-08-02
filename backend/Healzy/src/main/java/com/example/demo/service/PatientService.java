package com.example.demo.service;

import com.example.demo.dto.LoginDto;
import com.example.demo.dto.PatientRegisterDto;
import com.example.demo.entity.Doctor;
import com.example.demo.entity.Patient;
import com.example.demo.enums.Role;
import com.example.demo.repository.PatientRepository;
import com.example.demo.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class PatientService {


    @Autowired
    PatientRepository patientRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    JwtService jwtService;


    public Patient patientRegister(PatientRegisterDto dto){

        Boolean exists = patientRepository.
                findByEmail(dto.getEmail())
                .isPresent();

        if (exists){
            throw new RuntimeException("email already exist");
        }

        Patient patient = new Patient();

        patient.setName(dto.getName());
        patient.setEmail(dto.getEmail());
        patient.setPassword(passwordEncoder.encode(
                dto.getPassword()
        ));

        patient.setRole(Role.PATIENT);

        return patientRepository.save(patient);
    }


    public String loginPatient(LoginDto dto){
        Patient patient = patientRepository.findByEmail(dto.getEmail()).orElseThrow(
                ()-> new RuntimeException("Patient not found")
        );


        Boolean matches = passwordEncoder.matches(
                dto.getPassword(),
                patient.getPassword()
        );

        if (!matches){
            throw new RuntimeException("invalid password");
        }

        return jwtService.generateToken(
                patient.getEmail(),Role.PATIENT
        );
    }


    public Patient getLoggedInPatient(String email) {

        return patientRepository

                .findByEmail(email)

                .orElseThrow(() ->
                        new RuntimeException("patient not found")
                );
    }


    public Patient patientUpdate(Patient patient){
        return patientRepository.save(patient);
    }

}
