package com.gateway.Controller;

import java.util.Map;

import org.springframework.http.HttpCookie;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.server.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.server.ServerWebExchange;

import com.gateway.Configuration.JwtService;
import com.gateway.cookie.CookieService;
import com.gateway.cookie.RefreshTokenService;

import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/auth")

public class AuthController {

    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final CookieService cookieService;

    public AuthController(JwtService jwtService, RefreshTokenService refreshTokenService, CookieService cookieService) {
        this.jwtService = jwtService;
        this.refreshTokenService = refreshTokenService;
        this.cookieService = cookieService;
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

    @GetMapping("/csrf")
    public Mono<CsrfToken> csrf(ServerWebExchange exchange) {
        return exchange.getAttributeOrDefault(CsrfToken.class.getName(), Mono.empty());
    }

    @PostMapping("/refresh")
    public Mono<Void> refresh(ServerWebExchange exchange) {

        HttpCookie cookie = exchange.getRequest()
                .getCookies()
                .getFirst("refresh_token");

        if (cookie == null) {

            return Mono.error(new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Refresh token missing"));
        }

        ServerHttpResponse response = exchange.getResponse();

        return refreshTokenService
                .rotateRefreshToken(cookie.getValue())
                .flatMap(token -> {

                    String accessToken = jwtService.generateToken(
                            token.userId(),
                            token.email(),
                            token.role());

                    cookieService.addAccessTokenCookie(
                            response,
                            accessToken);

                    cookieService.addRefreshTokenCookie(
                            response,
                            token.token());
                    response.setStatusCode(HttpStatus.OK);
                    return response.setComplete();
                });
    }


    @PostMapping("/logout")
    public Mono<Void> logout(ServerWebExchange exchange) {
        HttpCookie cookie = exchange.getRequest()
                .getCookies()
                .getFirst("refresh_token");

        ServerHttpResponse response = exchange.getResponse();

        Mono<Void> revoke = cookie == null
                ? Mono.empty()
                : refreshTokenService.revokeRefreshToken(
                        cookie.getValue()
                );

        return revoke.then(Mono.defer(() -> {
            cookieService.clearCookies(response);
            response.setStatusCode(HttpStatus.NO_CONTENT);
            return response.setComplete();
        }));
    }

}