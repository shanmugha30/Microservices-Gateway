package com.prep.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.prep.Entity.Note;
import com.prep.Entity.Question;
import com.prep.Entity.Topic;
import com.prep.model.CursorPageResponse;
import com.prep.model.NoteRequest;
import com.prep.service.PrepSerivce;

@RestController
@RequestMapping("/api/v1")
public class PrepController {

	private final PrepSerivce prepService;

	public PrepController(PrepSerivce prepService) {
		this.prepService = prepService;
	}

	@GetMapping("/topics")
	public ResponseEntity<Page<Topic>> getAllTopics(Pageable pageable) {
		return ResponseEntity.ok(prepService.getAllTopics(pageable));
	}

	@GetMapping("/topic/{Id}")
	public ResponseEntity<CursorPageResponse<Question>> getQuestionsByTopic(@PathVariable("Id") Long topicId,@RequestParam(required=false) Long cursor,@RequestParam(defaultValue="5") int size) {
		return ResponseEntity.ok(prepService.getByTopic(topicId, cursor,size));
	}

	// creating question

	@PostMapping("/topics/{topicId}/questions")
	public ResponseEntity<Void> createQuestion(@PathVariable("topicId") Long topicId, @RequestBody Question question) {
		prepService.createQuestionforTopic(topicId, question);
		return ResponseEntity.status(HttpStatus.CREATED).build();
	}

	// getNoteforTopic
	@GetMapping("/topic/{topicId}/notes")
	public ResponseEntity<Note> getNotesByTopic(@PathVariable("topicId") Long topicId) {
		System.out.println("Fetching notes for topic ID: " + topicId);
		return ResponseEntity.ok(prepService.getNoteforTopic(topicId));
	}

	// saveNoteforTopic
	@PostMapping("/topic/{topicId}/notes")
	public ResponseEntity<Void> saveNotesByTopic(@PathVariable("topicId") Long topicId,
			@RequestBody NoteRequest noterequest) {
		prepService.saveNoteForTopic(topicId, noterequest.getContent());
		return ResponseEntity.status(HttpStatus.CREATED).build();

	}

}
