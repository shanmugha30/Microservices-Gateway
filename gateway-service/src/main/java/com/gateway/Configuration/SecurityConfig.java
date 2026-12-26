
package com.gateway.Configuration;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.security.web.server.csrf.CookieServerCsrfTokenRepository;
import org.springframework.security.web.server.csrf.ServerCsrfTokenRequestAttributeHandler;
import org.springframework.security.web.server.csrf.ServerCsrfTokenRepository;
import org.springframework.security.web.server.util.matcher.PathPatternParserServerWebExchangeMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;
import org.springframework.web.reactive.function.client.WebClient;

import com.gateway.cookie.CookieTokenAuthenticationConverter;

import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;

@Configuration
@EnableWebFluxSecurity
public class SecurityConfig {

        @Bean
        public CorsConfigurationSource corsConfigurationSource() {

                CorsConfiguration config = new CorsConfiguration();

                config.setAllowedOrigins(List.of("http://127.0.0.1:5173", "http://localhost:5173"));
                config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
                config.setAllowedHeaders(List.of("*"));
                config.setAllowCredentials(true);
                config.setMaxAge(3600L);
                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
                source.registerCorsConfiguration("/**", config);

                return source;
        }

        @Bean
        public ServerCsrfTokenRepository csrfTokenRepository() {
                CookieServerCsrfTokenRepository repository =
                                CookieServerCsrfTokenRepository.withHttpOnlyFalse();
                repository.setCookieName("XSRF-TOKEN");
                repository.setHeaderName("X-XSRF-TOKEN");
                return repository;
        }

        @Bean
        @Order(1)
        public SecurityWebFilterChain apiSecurity(
                        ServerHttpSecurity http) {

                return http
                                .securityMatcher(
                                        new PathPatternParserServerWebExchangeMatcher(
                                                "/api/**"))
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                                .csrf(csrf -> csrf
                                                .csrfTokenRepository(csrfTokenRepository())
                                                .csrfTokenRequestHandler(
                                                                new ServerCsrfTokenRequestAttributeHandler()))
                                .authorizeExchange(exchange -> exchange
                                                .anyExchange().authenticated())
                                .oauth2ResourceServer(oauth2 -> oauth2
                                        .bearerTokenConverter(new CookieTokenAuthenticationConverter())
                                        .jwt(Customizer.withDefaults()))
                                .build();
        }

        @Bean
        @Order(2)
        public SecurityWebFilterChain loginSecurity(
                        ServerHttpSecurity http,
                        OAuthSuccessHandler successHandler) {

                return http
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                                .csrf(csrf -> csrf
                                                .csrfTokenRepository(csrfTokenRepository())
                                                .csrfTokenRequestHandler(
                                                                new ServerCsrfTokenRequestAttributeHandler()))
                                .authorizeExchange(exchange -> exchange
                                                .pathMatchers(
                                                                "/oauth2/**",
                                                                "/login/oauth2/**",
                                                                "/auth/csrf",
                                                                "/auth/refresh",
                                                                "/auth/logout")
                                                .permitAll()
                                                .anyExchange().authenticated())
                                .oauth2Login(oauth2 -> oauth2
                                                .authenticationSuccessHandler(successHandler))
                                .build();
        }

        @Bean
        public WebClient.Builder webClientBuilder() {
                return WebClient.builder();
        }

}