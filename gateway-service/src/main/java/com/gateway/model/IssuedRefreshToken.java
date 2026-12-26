package com.gateway.model;

public record IssuedRefreshToken(String token,
        String userId,
        String email,
        String role) {

}
