package com.example.demo.dto;


import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public class AppointmentRequestDto {

        private UUID doctorId;

        private String disease;

        private String symptoms;

        private String notes;

        private LocalDate appointmentDate;

        private LocalTime appointmentTime;

        private String mode;


    public UUID getDoctorId() {
        return doctorId;
    }



    public void setDoctorId(UUID doctorId) {
        this.doctorId = doctorId;
    }

    public String getDisease() {
        return disease;
    }

    public void setDisease(String disease) {
        this.disease = disease;
    }

    public String getSymptoms() {
        return symptoms;
    }

    public void setSymptoms(String symptoms) {
        this.symptoms = symptoms;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }

    public void setAppointmentTime(LocalTime appointmentTime) {
        this.appointmentTime = appointmentTime;
    }

    public String getMode() {
        return mode;
    }

    public void setMode(String mode) {
        this.mode = mode;
    }
}
