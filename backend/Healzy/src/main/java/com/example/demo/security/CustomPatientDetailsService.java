package com.example.demo.security;


import com.example.demo.entity.Patient;

import com.example.demo.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class CustomPatientDetailsService implements UserDetailsService {


    @Autowired
    private PatientRepository patientRepository;


    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(()->
                                new UsernameNotFoundException("patient not found")
                        );

        return new User(

               patient.getEmail(),

                patient.getPassword(),

                List.of()
        );
    }
}
