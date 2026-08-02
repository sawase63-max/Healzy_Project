package com.example.demo.controller;

import com.example.demo.dto.*;
import com.example.demo.entity.Doctor;
import com.example.demo.entity.Patient;
import com.example.demo.repository.PatientRepository;
import com.example.demo.security.JwtService;
import com.example.demo.service.PatientService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@RestController
@RequestMapping("/patient")
@CrossOrigin("*")
public class PatientController {

    @Autowired
    PatientService patientService;
    @Autowired
    PatientRepository patientRepository;

    @Autowired
    JwtService jwtService;


    @PostMapping("/register")
    public ResponseEntity<String> patientRegister(@RequestBody PatientRegisterDto dto){
        patientService.patientRegister(dto);

        return ResponseEntity.ok("Patient Registration completed!");
    }

    @PostMapping("/login")
    public LoginResponseDto loginPatient(@RequestBody LoginDto dto){
        String token =
             patientService.loginPatient(dto);

        LoginResponseDto response =
                new LoginResponseDto();

        response.setToken(token);

        response.setRole("PATIENT");

        return response;
    }


    @GetMapping("me")
    public PatientResponseDto getMe(
            Authentication authentication
    ) {

        String email =
                authentication.getName();

        Patient patient =  patientService
                .getLoggedInPatient(email);

        PatientResponseDto dto = new PatientResponseDto();

        dto.setId(patient.getId());
        dto.setName(patient.getName());
        dto.setEmail(patient.getEmail());
        dto.setPhoneNumber(patient.getPhoneNumber());
        dto.setGender(patient.getGender());
        dto.setAddress(patient.getAddress());
        dto.setDisease(patient.getDisease());
        dto.setProfileImage(patient.getProfileImage());
        dto.setBloodGroup(patient.getBloodGroup());


        return dto;

    }

    @PutMapping("/updatepatient/{id}")
    public ResponseEntity<String> updatePatient(@PathVariable UUID id, @RequestBody Patient patientUpdate){

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("patient Not Found"));

        patient.setName(patientUpdate.getName());
        patient.setAge(patientUpdate.getAge());
        patient.setAddress(patientUpdate.getAddress());
        patient.setPhoneNumber(patient.getPhoneNumber());
        patient.setDisease(patientUpdate.getDisease());
        patient.setEmail(patientUpdate.getEmail());
        patient.setBloodGroup(patientUpdate.getBloodGroup());


        patientService.patientUpdate(patient);

        return ResponseEntity.ok("Patient updated");

    }



    @PostMapping("/upload-profile")
    public ResponseEntity<?> uploadProfile(
            @RequestParam("file") MultipartFile file,
            HttpServletRequest request) {

        try {

            String authHeader = request.getHeader("Authorization");

            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return ResponseEntity.badRequest().body("Token Missing");
            }

            String token = authHeader.substring(7);

            String email = jwtService.extractEmail(token);

            Patient doctor = patientRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("Doctor not found"));

            String fileName =
                    System.currentTimeMillis() + "_" + file.getOriginalFilename();

            Path uploadPath = Paths.get("uploads");

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Files.copy(
                    file.getInputStream(),
                    uploadPath.resolve(fileName),
                    StandardCopyOption.REPLACE_EXISTING
            );

            doctor.setProfileImage(fileName);

            patientRepository.save(doctor);

            return ResponseEntity.ok(fileName);

        } catch (Exception e) {

            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}
