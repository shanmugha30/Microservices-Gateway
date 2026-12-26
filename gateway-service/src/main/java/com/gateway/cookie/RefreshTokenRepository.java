package com.gateway.cookie;

import java.util.UUID;

import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import org.springframework.stereotype.Repository;

import com.gateway.model.RefreshToken;

import reactor.core.publisher.Mono;

import java.util.List;

@Repository
public interface RefreshTokenRepository extends ReactiveCrudRepository<RefreshToken, UUID> {
        Mono<RefreshToken> findByTokenHash(String tokenHash);

        @Query("""
                        UPDATE refresh_token
                        SET revoked = TRUE
                        WHERE id = :id
                        AND revoked = FALSE
                        AND expires_at > CURRENT_TIMESTAMP
                        """)
        Mono<Integer> revokeActiveToken(@Param("id") UUID id);

        @Query("""
                        UPDATE refresh_token
                        SET revoked = TRUE
                        WHERE token_family_id = :familyId
                        """)
        Mono<Integer> revokeFamily(
                        @Param("familyId") UUID familyId);
}
