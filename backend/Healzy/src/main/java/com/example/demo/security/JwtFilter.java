package com.example.demo.security;


import java.io.IOException;
import java.util.Collections;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Override
    protected void doFilterInternal(

            HttpServletRequest request,

            HttpServletResponse response,

            FilterChain filterChain

    ) throws ServletException, IOException {

        // GET AUTH HEADER
        String authHeader =
                request.getHeader("Authorization");

        // CHECK HEADER
        if (authHeader == null
                || !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);

            return;
        }

        // REMOVE "Bearer "
        String token = authHeader.substring(7);

        try {

            // EXTRACT EMAIL
            String email = jwtService.extractEmail(token);

            // VALIDATE TOKEN
            if (email != null
                    && jwtService.validateToken(token)) {

                // CREATE AUTH OBJECT
                UsernamePasswordAuthenticationToken authToken =

                        new UsernamePasswordAuthenticationToken(

                                email,

                                null,

                                Collections.singletonList(
                                        new SimpleGrantedAuthority("ROLE_DOCTOR")
                                )
                        );

                // SET DETAILS
                authToken.setDetails(

                        new WebAuthenticationDetailsSource()

                                .buildDetails(request)
                );

                // SET AUTHENTICATION
                SecurityContextHolder.getContext()

                        .setAuthentication(authToken);
            }

        } catch (Exception e) {

            System.out.println("JWT ERROR : " + e.getMessage());
        }

        // CONTINUE FILTER
        filterChain.doFilter(request, response);
    }
}