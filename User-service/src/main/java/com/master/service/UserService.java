package com.master.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.master.Entity.User;
import com.master.Entity.UserRequest;
import com.master.Entity.UserResponse;
import com.master.repo.UserRepository;

@Service
public class UserService {
    private final UserRepository repository;
    //private final KafkaTemplate<String, UserRegisteredEvent> kafkaTemplate;

    public UserService(UserRepository userRepository){//, KafkaTemplate<String, UserRegisteredEvent> kafkaTemplate) {
        this.repository = userRepository;
       // this.kafkaTemplate = kafkaTemplate;
    }

    public List<User> getUsers() {
        return repository.findAll();
    }
    

    public UserResponse registerOrUpdate(UserRequest request) {

        System.out.println("Email: " + request.email());
        User user = repository
                .findByEmail(request.email())
                .orElse(new User());

        user.setProvider(request.provider());
        user.setProviderId(request.providerId());
        user.setEmail(request.email());
        user.setName(request.name());
        user.setPictureUrl(request.pictureUrl());



        System.out.println("Existing user ID: " + user.getId());
        User savedUser= repository.save(user);
        return new UserResponse(savedUser.getId(), savedUser.getEmail(), "USER");
    }


    
    
    // public User getOrCreateUserFromJwt(Jwt jwt) {
    	
    // 	String oauthSub = jwt.getSubject();
    //     String email = jwt.getClaimAsString("email");
    //     String rawUsername = jwt.getClaimAsString("preferred_username");
        
    //     if (rawUsername == null) {
    //     	rawUsername = email != null ? email.split("@")[0] : "user_" + oauthSub;
    //     }
        
    //     final String username = rawUsername; 
    //     return userRepository.findByOauthSub(oauthSub).orElseGet(() -> {
    //         User newUser = new User();
    //         newUser.setOauthSub(oauthSub);
    //         newUser.setEmail(email);
    //         newUser.setUsername(username);
    //         newUser.setCreatedAt(LocalDateTime.now());
            
    //         User savedUser = userRepository.save(newUser);

    //         UserRegisteredEvent event = new UserRegisteredEvent(
    //             savedUser.getUserId(),
    //             savedUser.getOauthSub(),
    //             savedUser.getEmail(),
    //             savedUser.getUsername());
            
    //         kafkaTemplate.send("user-events", savedUser.getOauthSub(), event);

    //         return savedUser;
    //     });
    // }
}
