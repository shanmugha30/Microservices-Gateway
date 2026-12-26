package com.gateway.model;

import java.time.Instant;
import java.util.UUID;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

import lombok.Data;

@Table(name = "refresh_token")
@Data
public class RefreshToken {
    @Id
    private UUID id;

    @Column("user_id")
    private String userId;

    private String email;

    private String role;

    @Column("token_hash")
    private String tokenHash;

    @Column("token_family_id")
    private UUID tokenFamilyId;

    @Column("created_at")
    private Instant createdAt;

    @Column("expires_at")
    private Instant expiresAt;

    private boolean revoked;
}
