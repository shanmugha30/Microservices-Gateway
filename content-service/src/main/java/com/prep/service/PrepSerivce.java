package com.prep.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.prep.Entity.Note;
import com.prep.Entity.Question;
import com.prep.Entity.Topic;
import com.prep.model.CursorPageResponse;
import com.prep.repo.NoteRepo;
import com.prep.repo.QuestionsRepo;
import com.prep.repo.TopicRepo;

@Service
public class PrepSerivce {

	private final TopicRepo topicRepository;
	private final QuestionsRepo questionRepository;
	private final NoteRepo noteRepository;


	public PrepSerivce(TopicRepo topicRepository, QuestionsRepo questionRepository, NoteRepo noteRepository) {
		this.topicRepository = topicRepository;
		this.questionRepository = questionRepository;
		this.noteRepository = noteRepository;
	}

	
	public Page<Topic> getAllTopics(@PageableDefault(page = 0, size = 10, sort = "createdAt") Pageable pageable) {
		return topicRepository.findAll(pageable);
	}

	// now return all questions

	public CursorPageResponse<Question> getByTopic(Long topicId, Long cursor,int size) {
		Pageable pageable=PageRequest.of(0,size);
		List<Question> questions=questionRepository.findByTopicAndUserOrCommon(topicId, getCurrentUserId(),cursor, pageable);
		Boolean hasNext=questions.size() ==size;
		Long nxtCursor=hasNext ? questions.get(questions.size()-1).getQId():null;
		return new CursorPageResponse<Question>(questions,hasNext,size,nxtCursor);
	}

	public void createQuestionforTopic(Long topicId, Question question) {
		// find the userid and set it to the question very simple
		// validate userid here only as it is best practice
	}

	public Note getNoteforTopic(Long topicId) {
		// Authentication auth=SecurityContextHolder.getContext().getAuthentication();
		// OAuth2User oAuth2User = (OAuth2User) auth.getPrincipal();
		// String user_name = "";//oAuth2User.getAttribute("name");

		// Jwt jwt = (Jwt)
		// SecurityContextHolder.getContext().getAuthentication().getPrincipal();
		// String oauthSub = jwt.getSubject();
		System.out.println("Current User ID: " + getCurrentUserId()+" for Topic ID: " + topicId);
		System.out.println("Note Repository: "+noteRepository.findByTopicTopicIdAndUserId(topicId, getCurrentUserId()));
		return noteRepository.findByTopicTopicIdAndUserId(topicId, getCurrentUserId()).orElse(new Note());
	}

	public void saveNoteForTopic(Long topicId, String content) {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		// OAuth2User oAuth2User = (OAuth2User) auth.getPrincipal();
		// Jwt jwt = (Jwt)
		// SecurityContextHolder.getContext().getAuthentication().getPrincipal();

		// Check if note already exists to update it, otherwise create a new one
		Long currentUserId = getCurrentUserId();
		Note note = noteRepository.findByTopicTopicIdAndUserId(topicId, currentUserId)
				.orElse(new Note());

		Topic topic = topicRepository.findById(topicId).orElseThrow(() -> new RuntimeException("User Not Found"));

		note.setTopic(topic);
		note.setUserId(currentUserId);
		note.setContent(content);
		note.setUpdatedAt(LocalDateTime.now());

		noteRepository.save(note);
	}

	// else

	// {
	// throw new RuntimeException("Authentication information is missing or
	// invalid.");
	// }

	// LocalUser currentUser = localUserRepository.findByOauthSub(oauthSub)
	// .orElseThrow(() -> new RuntimeException("User profile not synchronized yet.
	// Please try again."));

	// Check if note already exists to update it, otherwise create a new one
	// Note note = noteRepository.findByTopicTopicIdAndUserId(topicId,
	// currentUser.getUserId())
	// .orElse(new Note());

	// Topic topic = topicRepository.findById(topicId).orElseThrow(() -> new
	// RuntimeException("User Not Found"));

	// note.setTopic(topic);note.setUser(currentUser);note.setContent(content);note.setUpdatedAt(LocalDateTime.now());

	// noteRepository.save(note);
	// }

	public Long getCurrentUserId() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		if (authentication == null ||
				!(authentication.getPrincipal() instanceof Jwt jwt)) {
			throw new RuntimeException("Invalid authentication");
		}

		return Long.parseLong(jwt.getSubject());
	}

}
