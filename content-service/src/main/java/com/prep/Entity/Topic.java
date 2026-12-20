package com.prep.Entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Topic {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@Column(name = "TopicId")
	private Long topicId;
	@Column(name = "topic_name", nullable = false, unique = true, length = 150)
	private String name;
	@Column(name = "created_at")
	private LocalDateTime createdAt;
}
