package com.example.demo.dto;

public class LoginResponseDto {

    private String token;

    private String role;

    
    
    // GETTER
    public String getToken() {

        return token;
    }

    public String getRole() {

        return role;
    }

    
    
    // SETTER
    public void setToken(String token) {

        this.token = token;
    }

    public void setRole(String role) {

        this.role = role;
    }
}