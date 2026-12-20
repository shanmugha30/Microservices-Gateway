package com.master.Entity;

public record UserRequest(
        String provider,
        String providerId,
        String email,
        String name,
        String pictureUrl
) {
}
