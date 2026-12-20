package com.prep.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.prep.Entity.Note;

@Repository
public interface NoteRepo extends JpaRepository<Note, Long> {
	@Query("""
			SELECT n
			FROM Note n
			WHERE n.topic.topicId = :topicId
			AND n.userId = :userId
			""")
	public Optional<Note> findByTopicTopicIdAndUserId(Long topicId, Long userId);
}
