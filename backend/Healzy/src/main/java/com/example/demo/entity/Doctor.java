package com.example.demo.entity;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.example.demo.enums.Role;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
@Entity
public class Doctor {
	  @Id
	    @GeneratedValue(strategy = GenerationType.UUID)
	    private UUID id;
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
	    private String specialization;
        private Integer experience;
	    private Double consultationFee;
	    private String qualification;
	    private String clinicName;
	    private String address;
	    @Column(length = 1000)
	    private String bio;
	    private String profileImage;
	    private Boolean available = true;
	    @Enumerated(EnumType.STRING)
	    private Role role = Role.DOCTOR;
	    private LocalDateTime createdAt = LocalDateTime.now();
	    @OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL)
        @JsonIgnore
	    private List<Appointment> appointments;
	    
	    

		public Doctor() {
			super();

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

		public String getSpecialization() {
			return specialization;
		}

		public Integer getExperience() {
			return experience;
		}

		public Double getConsultationFee() {
			return consultationFee;
		}

		public String getQualification() {
			return qualification;
		}

		public String getClinicName() {
			return clinicName;
		}

		public String getAddress() {
			return address;
		}

		public String getBio() {
			return bio;
		}

		public String getProfileImage() {
			return profileImage;
		}

		public Boolean getAvailable() {
			return available;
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

		public void setSpecialization(String specialization) {
			this.specialization = specialization;
		}

		public void setExperience(Integer experience) {
			this.experience = experience;
		}

		public void setConsultationFee(Double consultationFee) {
			this.consultationFee = consultationFee;
		}

		public void setQualification(String qualification) {
			this.qualification = qualification;
		}

		public void setClinicName(String clinicName) {
			this.clinicName = clinicName;
		}

		public void setAddress(String address) {
			this.address = address;
		}

		public void setBio(String bio) {
			this.bio = bio;
		}

		public void setProfileImage(String profileImage) {
			this.profileImage = profileImage;
		}

		public void setAvailable(Boolean available) {
			this.available = available;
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