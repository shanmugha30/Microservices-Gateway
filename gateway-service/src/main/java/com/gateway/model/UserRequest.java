package com.gateway.model;

public record UserRequest(
        String providerId,
        String googleId,
        String email,
        String name,
        String pictureUrl
) {
}

