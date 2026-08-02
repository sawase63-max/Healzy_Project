package com.example.demo.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Doctor;


@Repository
public interface DoctorRepository extends JpaRepository<Doctor, UUID>{
	
	Optional<Doctor> findByEmail(String email);

	Optional<Doctor> findById(UUID id);

    List<Doctor> findAll();
   
}
