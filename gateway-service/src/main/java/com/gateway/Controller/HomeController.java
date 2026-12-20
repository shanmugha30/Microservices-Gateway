package com.gateway.Controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gateway.Configuration.JwtService;

@RestController
public class HomeController {

    private final JwtService jwtService;

    public HomeController(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @GetMapping("/")
    public String home(Authentication authentication) {
        return "Logged in as " + authentication.getName();
    }



        @GetMapping("/me")
    public Map<String, Object> me(
            @AuthenticationPrincipal OidcUser user) {

        return user.getClaims();
    }

    @GetMapping("/auth-failed")
    public String authFailed() {
        return "User authentication failed due to invalid credentials";
    }
}