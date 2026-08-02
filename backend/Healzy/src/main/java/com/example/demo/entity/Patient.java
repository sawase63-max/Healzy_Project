package com.example.demo.entity;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;


import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.example.demo.enums.Role;

@Entity
@Table(name = "patients")


public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // Basic Details
    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(unique = true)
    private String phoneNumber;

    private String gender;

    private Integer age;

    private String bloodGroup;

    // Address
    private String address;

  

    // Profile
    private String profileImage;

    // Medical
    private String disease;

    

    // Security Role
    @Enumerated(EnumType.STRING)
    private Role role = Role.PATIENT;

    // Audit
    private LocalDateTime createdAt = LocalDateTime.now();

    // Relations
    @OneToMany(mappedBy = "patient")
    @JsonIgnore
    private List<Appointment> appointments;

    
    
    
    
	public Patient() {
		super();
		// TODO Auto-generated constructor stub
	}

	public UUID getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public String getEmail() {
		return email;
	}

	public String getPassword() {
		return password;
	}

	public String getPhoneNumber() {
		return phoneNumber;
	}

	public String getGender() {
		return gender;
	}

	public Integer getAge() {
		return age;
	}

	public String getBloodGroup() {
		return bloodGroup;
	}

	public String getAddress() {
		return address;
	}

	public String getProfileImage() {
		return profileImage;
	}

	public String getDisease() {
		return disease;
	}

	public Role getRole() {
		return role;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public List<Appointment> getAppointments() {
		return appointments;
	}

	public void setId(UUID id) {
		this.id = id;
	}

	public void setName(String name) {
		this.name = name;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public void setAge(Integer age) {
		this.age = age;
	}

	public void setBloodGroup(String bloodGroup) {
		this.bloodGroup = bloodGroup;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public void setProfileImage(String profileImage) {
		this.profileImage = profileImage;
	}

	public void setDisease(String disease) {
		this.disease = disease;
	}

	public void setRole(Role role) {
		this.role = role;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public void setAppointments(List<Appointment> appointments) {
		this.appointments = appointments;
	}
    
    
    
    
}