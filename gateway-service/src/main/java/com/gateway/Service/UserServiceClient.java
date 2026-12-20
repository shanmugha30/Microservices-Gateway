package com.gateway.Service;

import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.gateway.model.UserRequest;
import com.gateway.model.UserResponse;

import reactor.core.publisher.Mono;

@Service
public class UserServiceClient {

    private final WebClient webclient;

    public UserServiceClient(WebClient.Builder builder) {
        this.webclient = builder.baseUrl("http://localhost:8082").build();
    }
    
    public Mono<UserResponse> registerUser(OidcUser oidcuser) {

        UserRequest request = new UserRequest(
                                "Google",
                                oidcuser.getSubject(),
                                oidcuser.getEmail(),
                                oidcuser.getFullName(),
                                oidcuser.getPicture());
        return webclient.post()
                .uri("/api/users/oauth-register")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(UserResponse.class);
    }
}
