package com.example.demo.security;

import com.example.demo.enums.Role;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;

@Service
public class JwtService {

    private final String SECRET =
            "mysecretkeymysecretkeymysecretkey12345";

    private final Key key =
            Keys.hmacShaKeyFor(SECRET.getBytes());

    // ================= GENERATE TOKEN =================

    public String generateToken(
            String email,
            Role role
    ) {

        return Jwts.builder()

                .setSubject(email)

                .claim(
                        "role",
                        role
                )

                .setIssuedAt(
                        new Date()
                )

                .setExpiration(

                        new Date(
                                System.currentTimeMillis()
                                        + 1000 * 60 * 60 * 24
                        )
                )

                .signWith(
                        key,
                        SignatureAlgorithm.HS256
                )

                .compact();
    }

    // ================= EXTRACT EMAIL =================

    public String extractEmail(
            String token
    ) {

        return extractClaims(token)
                .getSubject();
    }

    // ================= EXTRACT ROLE =================

    public String extractRole(
            String token
    ) {

        return extractClaims(token)
                .get("role", String.class);
    }

    // ================= EXTRACT CLAIMS =================

    public Claims extractClaims(
            String token
    ) {

        return Jwts.parserBuilder()

                .setSigningKey(key)

                .build()

                .parseClaimsJws(token)

                .getBody();
    }

    // ================= VALIDATE TOKEN =================

    public boolean validateToken(
            String token
    ) {

        try {

            extractClaims(token);

            return true;

        } catch (Exception e) {

            return false;
        }
    }
}