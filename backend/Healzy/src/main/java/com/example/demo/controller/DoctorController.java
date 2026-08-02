package com.example.demo.controller;
import com.example.demo.dto.*;
import com.example.demo.entity.Patient;
import com.example.demo.repository.PatientRepository;
import com.example.demo.security.JwtService;
import com.example.demo.service.AppointmentService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.demo.entity.Doctor;
import com.example.demo.repository.DoctorRepository;
import com.example.demo.service.DoctorService;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;


@RestController
@RequestMapping("/doctor")
@CrossOrigin("*")
public class DoctorController {


    @Autowired
    private  DoctorRepository doctorRepository;
	   @Autowired
	    private DoctorService doctorService;
       @Autowired
       JwtService jwtService;

	    @PostMapping("/register")
	    public ResponseEntity<String> registerDoctor( @RequestBody DoctorRegisterDto dto) {
	    	doctorService.registerDoctor(dto);
	        return ResponseEntity.ok("doctor Registration completed!");
	    }
	    
	    
	    @PostMapping("/doctorLogin")
	    public LoginResponseDto loginDoctor(@RequestBody LoginDto dto) {

	    	  String token =
	    	            doctorService.loginDoctor(dto);

	    	    LoginResponseDto response =
	    	            new LoginResponseDto();
              
	    	    response.setToken(token);

	    	    response.setRole("DOCTOR");

	    	    return response;
	    }
	    
	    
	    @GetMapping("/me")
	    public DoctorResponseDto getMe(
	            Authentication authentication
	    ) {

	        String email =
	                authentication.getName();

	        Doctor doctor =  doctorService
	                .getLoggedInDoctor(email);
	        
	        DoctorResponseDto dto = new DoctorResponseDto();
	        
	        dto.setId(doctor.getId());
	        dto.setName(doctor.getName());
	        dto.setEmail(doctor.getEmail());
	        dto.setSpecialization(doctor.getSpecialization());
	        dto.setExperience(doctor.getExperience());
	        dto.setQualification(doctor.getQualification());
	        dto.setPhoneNumber(doctor.getPhoneNumber());
	        dto.setGender(doctor.getGender());
	        dto.setConsultationFee(doctor.getConsultationFee());
	        dto.setClinicName(doctor.getClinicName());
	        dto.setAddress(doctor.getAddress());
	        dto.setAvailable(doctor.getAvailable());
            dto.setProfileImage(doctor.getProfileImage());

	        
	        return dto;
	        
	    }

	    
            @GetMapping("/getdoctors")
            public  ResponseEntity<?> findAllDoc(){
                List<Doctor> doctors =  doctorService.findAllDoc();
                        
                if(doctors.isEmpty()|| doctors == null) {
                    return ResponseEntity.notFound().build();
                }
                else
                {
                        
                    List<DoctorResponseDto> dto1 = new ArrayList<DoctorResponseDto> ();
                    
                    doctors.forEach((val)->{
                        
                        DoctorResponseDto dto = new DoctorResponseDto(); 
                        
                          dto.setId(val.getId());
                        dto.setName(val.getName());
                        dto.setEmail(val.getEmail());
                        dto.setSpecialization(val.getSpecialization());
                        dto.setExperience(val.getExperience());
                        dto.setQualification(val.getQualification());
                        dto.setPhoneNumber(val.getPhoneNumber());
                        dto.setGender(val.getGender());
                        dto.setConsultationFee(val.getConsultationFee());
                        dto.setClinicName(val.getClinicName());
                        dto.setAddress(val.getAddress());
                        dto.setAvailable(val.getAvailable());
                          dto.setProfileImage(val.getProfileImage());
                        
                        dto1.add(dto);
                    });
                    
               
                      return ResponseEntity.ok(dto1);
                    
                }

              
            
        }
	    
	    
	    @PutMapping("/updateDoctor/{id}")
	    public ResponseEntity<?> updateDoctor(
	            @PathVariable UUID id,
	            @RequestBody Doctor updatedDoctor
	    ) {

	        Doctor doctor = doctorRepository.findById(id)
	                .orElseThrow(() -> new RuntimeException("Doctor Not Found"));

	        doctor.setName(updatedDoctor.getName());
	        doctor.setAge(updatedDoctor.getAge());
	        doctor.setGender(updatedDoctor.getGender());
	        doctor.setSpecialization(updatedDoctor.getSpecialization());
	        doctor.setQualification(updatedDoctor.getQualification());
	        doctor.setExperience(updatedDoctor.getExperience());
	        doctor.setConsultationFee(updatedDoctor.getConsultationFee());
	        doctor.setClinicName(updatedDoctor.getClinicName());
	        doctor.setPhoneNumber(updatedDoctor.getPhoneNumber());
	        doctor.setAddress(updatedDoctor.getAddress());
	        doctor.setBio(updatedDoctor.getBio());
	        doctor.setAvailable(updatedDoctor.getAvailable());

	        doctorService.updateDoctor(doctor);

	        return ResponseEntity.ok(doctor);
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

            Doctor doctor = doctorRepository.findByEmail(email)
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

            doctorRepository.save(doctor);

            return ResponseEntity.ok(fileName);

        } catch (Exception e) {

            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }




}
