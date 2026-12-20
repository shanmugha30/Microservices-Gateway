package com.master.Config;

import java.nio.charset.StandardCharsets;

import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.web.SecurityFilterChain;

import io.jsonwebtoken.security.Keys;

// @Configuration
// @EnableWebSecurity
// public class SecurityConfig {
//     @Value("${jwt.secret:mySecretKey123456789012345678901234567890}") // Default secret key if not provided
//     private String secretKey;

//     @Bean
//     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//         http
//             .csrf(csrf -> csrf.disable())
//             .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
//             .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()));
//         return http.build();
//     }

//     // Required ONLY if using a symmetric secret key (HS256)
//     @Bean
//     public JwtDecoder jwtDecoder() {
//         SecretKey key = new SecretKeySpec(secretKey.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
//         return NimbusJwtDecoder.withSecretKey(key).build();
//     }

// }

@Configuration
@EnableWebSecurity
public class SecurityConfig {

        @Value("${jwt.secret:mySecretKey123456789012345678901234567890}") // Default secret key if not provided
        private String secretKey;

        @Bean
        public SecurityFilterChain securityFilterChain(
                        HttpSecurity http) throws Exception {

                return http
                                .csrf(AbstractHttpConfigurer::disable)
                                .authorizeHttpRequests(auth -> auth
                                                .requestMatchers("/api/users/oauth-register").permitAll()
                                                .requestMatchers("/api/**")
                                                .authenticated()
                                                .anyRequest().denyAll())
                                .oauth2ResourceServer(oauth2 -> oauth2
                                                .jwt(Customizer.withDefaults()))
                                .build();
        }

        @Bean
        public JwtDecoder jwtDecoder() {
                return NimbusJwtDecoder
                                .withSecretKey(getSigningKey())
                                .macAlgorithm(MacAlgorithm.HS256)
                                .build();
        }

        public SecretKey getSigningKey() {
                byte[] keyBytes = secretKey.getBytes(StandardCharsets.UTF_8);
                return Keys.hmacShaKeyFor(keyBytes);
        }

}