package com.example.demo.security;



import com.example.demo.entity.Doctor;
import com.example.demo.repository.DoctorRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomDoctorDetailsService implements UserDetailsService {

    @Autowired
    private DoctorRepository doctorRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Doctor doctor = doctorRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Doctor not found"));

        return new User(

                doctor.getEmail(),

                doctor.getPassword(),

                List.of()
        );
    }
}