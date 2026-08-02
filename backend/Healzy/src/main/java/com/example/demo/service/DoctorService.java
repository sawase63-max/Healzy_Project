package com.example.demo.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.DoctorRegisterDto;
import com.example.demo.dto.LoginDto;
import com.example.demo.entity.Doctor;
import com.example.demo.enums.Role;
import com.example.demo.repository.DoctorRepository;
import com.example.demo.security.JwtService;

import java.util.List;


@Service

public class DoctorService {

	  @Autowired
	    private DoctorRepository doctorRepository;

	    @Autowired
	    private PasswordEncoder passwordEncoder;
	    
	    @Autowired
	    private JwtService jwtService;

	    public Doctor registerDoctor(DoctorRegisterDto dto) {

	        // CHECK EMAIL EXISTS
	        boolean exists = doctorRepository
	                .findByEmail(dto.getEmail())
	                .isPresent();

	        if (exists) {

	            throw new RuntimeException(
	                    "Email already exists"
	            );
	        }

	        // CREATE OBJECT
	        Doctor doctor = new Doctor();

	        // SET DATA
	        doctor.setName(dto.getName());

	        doctor.setEmail(dto.getEmail());

	        doctor.setPassword(
	                passwordEncoder.encode(
	                        dto.getPassword()
	                )
	        );

	        doctor.setRole(Role.DOCTOR);

	       
	        return doctorRepository.save(doctor);
    }
	    
	    
	    
	    
	   

	    public String loginDoctor(
	            LoginDto dto
	    ) {

	        Doctor doctor = doctorRepository

	                .findByEmail(dto.getEmail())

	                .orElseThrow(() ->
	                        new RuntimeException(
	                                "Doctor not found"
	                        )
	                );

	        boolean match =
	                passwordEncoder.matches(
	                        dto.getPassword(),
	                        doctor.getPassword()
	                );

	        if (!match) {

	            throw new RuntimeException(
	                    "Invalid Password"
	            );
	        }

	        return jwtService.generateToken(
	                doctor.getEmail(),Role.DOCTOR
	        );
	    }
	    
	    
	    public Doctor getLoggedInDoctor(String email) {

	        return doctorRepository

	                .findByEmail(email)

	                .orElseThrow(() ->
	                        new RuntimeException("Doctor not found")
	                );
	    }


        public  List<Doctor> findAllDoc(){
            List<Doctor> doctors =  doctorRepository.findAll();

          

                return doctors;
            
        }






		public Doctor updateDoctor(Doctor doctor) {
			
			return doctorRepository.save(doctor);
			
		}
}