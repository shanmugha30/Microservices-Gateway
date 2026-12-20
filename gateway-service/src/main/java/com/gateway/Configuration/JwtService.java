package com.gateway.Configuration;

import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.gateway.model.UserResponse;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {
    @Value("${jwt.secret:mySecretKey123456789012345678901234567890}") // Default secret key if not provided
    private String secretKey;

    @Value("${jwt.expiration:3600000}")
    private long jwtExpiration;

    public String generateToken(UserResponse user) {
        return Jwts.builder()
                .claims(Map.of("userId", user.email(), "role", user.role())) // Add custom claims (e.g., userId, role)
                .subject(user.userId().toString())   // Set the primary user identifier
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + jwtExpiration))
                .signWith(getSigningKey()) // Signs using HS256 by default for HMAC keys
                .compact();
    }

    public SecretKey getSigningKey() {
        byte[] keyBytes = secretKey.getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
