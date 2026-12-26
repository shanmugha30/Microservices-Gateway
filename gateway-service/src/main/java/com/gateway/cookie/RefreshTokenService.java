package com.gateway.cookie;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.gateway.model.IssuedRefreshToken;
import com.gateway.model.RefreshToken;

import reactor.core.publisher.Mono;

@Service
public class RefreshTokenService {
    // generate toekn method and hash will storing in DB
    private final SecureRandom secureRandom = new SecureRandom();

    private final RefreshTokenRepository repository;
    @Value("${jwt.refresh-expiration:604800000}")
    private long refreshExpiration;

    public RefreshTokenService(RefreshTokenRepository repository) {
        this.repository = repository;
    }

    private String generateRandomToken() {

        byte[] bytes = new byte[32];

        secureRandom.nextBytes(bytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(bytes);
    }

    private String hashToken(String token) {

        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(
                    token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);

        } catch (Exception exception) {
            throw new IllegalStateException(
                    "Unable to hash refresh token",
                    exception);
        }
    }

    public Mono<IssuedRefreshToken> generateRefreshToken(String userId, String email, String role) {
        return Mono.defer(() -> {

            String rawToken = generateRandomToken();

            Instant now = Instant.now();

            RefreshToken refreshToken = new RefreshToken();
            refreshToken.setId(UUID.randomUUID());
            refreshToken.setUserId(userId);
            refreshToken.setEmail(email);
            refreshToken.setRole(role);
            refreshToken.setTokenHash(hashToken(rawToken));
            refreshToken.setCreatedAt(now);
            refreshToken.setTokenFamilyId(UUID.randomUUID());
            refreshToken.setExpiresAt(now.plusMillis(refreshExpiration));
            refreshToken.setRevoked(false);

            return repository.save(refreshToken)
                    .map(saved -> new IssuedRefreshToken(
                            rawToken,
                            saved.getUserId(),
                            saved.getEmail(),
                            saved.getRole()));
        });
    }

    public Mono<IssuedRefreshToken> rotateRefreshToken(String rawToken) {
        return repository.findByTokenHash(hashToken(rawToken))
                .switchIfEmpty(Mono.error(unauthorized()))
                .flatMap(existing -> {

                    if (existing.isRevoked()) {
                        return repository
                                .revokeFamily(existing.getTokenFamilyId())
                                .then(Mono.error(unauthorized()));
                    }

                    if (!existing.getExpiresAt().isAfter(Instant.now())) {

                        return Mono.error(unauthorized());
                    }

                    String newRawToken = generateRandomToken();
                    Instant now = Instant.now();

                    RefreshToken newToken = new RefreshToken();
                    newToken.setId(UUID.randomUUID());
                    newToken.setUserId(existing.getUserId());
                    newToken.setEmail(existing.getEmail());
                    newToken.setRole(existing.getRole());
                    newToken.setTokenHash(hashToken(newRawToken));
                    newToken.setTokenFamilyId(existing.getTokenFamilyId());
                    newToken.setCreatedAt(now);
                    newToken.setExpiresAt(now.plusMillis(refreshExpiration));
                    newToken.setRevoked(false);

                    return repository.revokeActiveToken(existing.getId())
                            .flatMap(updated -> {

                                if (updated != 1) {
                                    return Mono.error(unauthorized());
                                }

                                return repository.save(newToken);
                            })
                            .map(saved -> new IssuedRefreshToken(
                                    newRawToken,
                                    saved.getUserId(),
                                    saved.getEmail(),
                                    saved.getRole()));
                    // .as(transactionalOperator::transactional);
                });
    }


     // Revoke token family during logout
    public Mono<Void> revokeRefreshToken(String rawToken) {

        if (rawToken == null || rawToken.isBlank()) {
            return Mono.empty();
        }
        return repository.findByTokenHash(hashToken(rawToken))
                .flatMap(token ->
                        repository.revokeFamily(
                                token.getTokenFamilyId()
                        )
                )
                .then();
    }

    private ResponseStatusException unauthorized() {
        return new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid or expired refresh token");
    }

}
