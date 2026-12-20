package com.gateway.Configuration;

import java.net.URI;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.server.WebFilterExchange;
import org.springframework.security.web.server.authentication.ServerAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ServerWebExchange;

import com.gateway.Service.UserServiceClient;
import com.gateway.model.UserRequest;

import reactor.core.publisher.Mono;
import tools.jackson.databind.ObjectMapper;

@Component
public class OAuthSuccessHandler
                implements ServerAuthenticationSuccessHandler {

        private final UserServiceClient userServiceClient;
        private final JwtService jwtService;
        private final ObjectMapper objectMapper;

        public OAuthSuccessHandler(UserServiceClient userServiceClient, JwtService jwtService,
                        ObjectMapper objectMapper) {
                this.userServiceClient = userServiceClient;
                this.jwtService = jwtService;
                this.objectMapper = objectMapper;
        }

        @Override
        public Mono<Void> onAuthenticationSuccess(WebFilterExchange webfilterexchange, Authentication authentication) {

                ServerWebExchange exchange = webfilterexchange.getExchange();
                OidcUser oidcuser = (OidcUser) authentication.getPrincipal();

                if (!Boolean.TRUE.equals(oidcuser.getEmailVerified())) {
                        return Mono.error(new IllegalStateException("Email not verified"));
                }

                return userServiceClient.registerUser(oidcuser)
                                .switchIfEmpty(Mono.error(new IllegalStateException("User registration failed")))
                                .map(user -> jwtService.generateToken(user))
                                .flatMap(token -> {
                                        // Map<String,Object> response=Map.of(
                                        // "access_token",token,
                                        // "token_type","Bearer",
                                        // "expires_in",900
                                        // );
                                        // System.out.println("Generated JWT Token: " + token);

                                        // byte[] bytes;
                                        // try{
                                        // bytes = objectMapper.writeValueAsBytes(response);
                                        // }catch(Exception e){
                                        // return Mono.error(new IllegalStateException("Failed to serialize response"));
                                        // }
                                        ServerHttpResponse httpResponse = exchange.getResponse();
                                        // httpResponse.getHeaders().setContentType(org.springframework.http.MediaType.APPLICATION_JSON);
                                        // httpResponse.getHeaders().setCacheControl("no-store");
                                        httpResponse.setStatusCode(HttpStatus.FOUND);
                                        httpResponse.getHeaders().setLocation(
                                                        URI.create("http://localhost:5173/#access_token=" + token));
                                        return httpResponse.setComplete();
                                        // return httpResponse
                                        //                 .writeWith(Mono.just(httpResponse.bufferFactory().wrap(bytes)));
                                });
        }
}