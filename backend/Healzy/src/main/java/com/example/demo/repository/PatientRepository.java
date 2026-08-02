package com.example.demo.repository;

import com.example.demo.entity.Doctor;
import com.example.demo.entity.Patient;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PatientRepository extends JpaRepository<Patient, UUID> {


    Optional<Patient> findByEmail(String email);
    Optional<Patient> findById(UUID id);
    List<Patient> findAll();
}
