package com.prep.Entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import lombok.Data;

@Entity
@Data
public class Question {
	

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="QId")
	private Long qId;
	

    @Column(nullable = false, columnDefinition = "TEXT")
    private String question;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String answer;

    // Many questions belong to one topic
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Topic topic;
    
    // @ManyToOne(fetch = FetchType.LAZY)
    // @JoinColumn(name = "created_by", nullable = true)
    @Column(name = "user_id", nullable = true)
    private Long userId;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

}
