package com.gateway.cookie;


import java.time.Duration;

import org.springframework.http.ResponseCookie;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Service;

@Service
public class CookieService {

    public void addAccessTokenCookie(
            ServerHttpResponse response,
            String accessToken) {

        ResponseCookie cookie = ResponseCookie
                .from("access_token", accessToken)
                .httpOnly(true)
                .secure(true)
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofMinutes(5))
                .build();

        response.addCookie(cookie);
    }

    public void addRefreshTokenCookie(
            ServerHttpResponse response,
            String refreshToken) {

        ResponseCookie cookie = ResponseCookie
                .from("refresh_token", refreshToken)
                .httpOnly(true)
                .secure(true)
                .sameSite("Lax")
                .path("/auth")
                .maxAge(Duration.ofDays(7))
                .build();

        response.addCookie(cookie);
    }

    public void clearCookies(ServerHttpResponse response) {

        response.addCookie(
                ResponseCookie.from("access_token", "")
                        .httpOnly(true)
                        .secure(true)
                        .sameSite("Lax")
                        .path("/")
                        .maxAge(Duration.ZERO)
                        .build()
        );

        response.addCookie(
                ResponseCookie.from("refresh_token", "")
                        .httpOnly(true)
                        .secure(true)
                        .sameSite("Lax")
                        .path("/auth")
                        .maxAge(Duration.ZERO)
                        .build()
        );
    }
}