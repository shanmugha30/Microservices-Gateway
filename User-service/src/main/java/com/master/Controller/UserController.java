package com.master.Controller;

import java.util.List;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.master.Entity.User;
import com.master.Entity.UserRequest;
import com.master.Entity.UserResponse;
import com.master.repo.UserRepository;
import com.master.service.UserService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;


@RestController
@RequestMapping("/api/users")
public class UserController {
	
	
	private final UserService userService;

	public UserController(UserService userService) {
		this.userService = userService;
	}

    @GetMapping
    public String home(@RequestHeader("X-USER-ID") Long userId) {
        System.out.println("usrid from gateway session-"+userId);
        return "Logged in as User Service is working fine";
    }

    @PostMapping("/oauth-register")
    public UserResponse registerOrUpdate(
            @RequestBody UserRequest request) {
        System.out.println("Received request: " + request);

        return userService.registerOrUpdate(request);
    }

	@GetMapping("/Allusers")
    public List<User> getUsers( ) {
        return userService.getUsers();
    }
	
}
