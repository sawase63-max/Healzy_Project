package com.example.demo.dto;


import com.example.demo.enums.Role;

import java.time.LocalDateTime;
import java.util.UUID;

public class PatientRegisterDto {


    private String name;
    private String email;
    private String password;
    private String address;




    public PatientRegisterDto(){
        super();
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

    public String getAddress() {
        return address;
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

    public void setAddress(String address) {
        this.address = address;
    }
}
