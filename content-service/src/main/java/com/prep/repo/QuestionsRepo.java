package com.prep.repo;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.prep.Entity.Question;
import com.prep.Entity.Topic;

@Repository
public interface QuestionsRepo extends JpaRepository<Question, Long> {

	@Query("""
			SELECT q FROM Question q
				WHERE q.topic.topicId = :topicId
				AND (q.userId = :userId OR q.userId IS NULL)
				AND (:cursor IS NULL OR q.qId < :cursor)
			ORDER BY q.qId DESC
			""")
	List<Question> findByTopicAndUserOrCommon(@Param("topicId") Long topicId, @Param("userId") Long userId,
			@Param("cursor") Long cursor,
			Pageable pageable);
}
