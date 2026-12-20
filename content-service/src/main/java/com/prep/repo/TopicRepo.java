package com.prep.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.prep.Entity.Topic;

@Repository
public interface TopicRepo extends JpaRepository<Topic, Long>{
	

}
