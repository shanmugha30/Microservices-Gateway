package com.gateway.Configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.NimbusReactiveJwtDecoder;
import org.springframework.security.oauth2.jwt.ReactiveJwtDecoder;
import org.springframework.security.oauth2.jwt.JwtValidators;

@Configuration
public class JwtDecoderConfig {

        @Bean
        public ReactiveJwtDecoder reactiveJwtDecoder(
                        JwtService jwtService) {

                NimbusReactiveJwtDecoder decoder = NimbusReactiveJwtDecoder
                                .withSecretKey(jwtService.getSigningKey())
                                .macAlgorithm(MacAlgorithm.HS256)
                                .build();

                decoder.setJwtValidator(
                                JwtValidators.createDefault());

                return decoder;
        }
}
