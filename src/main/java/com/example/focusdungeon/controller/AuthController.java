package com.example.focusdungeon.controller;

import com.example.focusdungeon.dto.UserRegistrationRequest;
import com.example.focusdungeon.model.User;
import com.example.focusdungeon.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // Povolení requestů z frontendu
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegistrationRequest request) {
        String username = request.getUsername();
        String email = request.getEmail();
        String password = request.getPassword();

        if (userService.findUserByUsername(username).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists!");
        }

        if (userService.findUserByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body("Email already registered!");
        }

        User user = userService.registerUser(username, email, password);
        return ResponseEntity.ok("User " + user.getUsername() + " registered successfully!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        if (userService.authenticate(username, password)) {
            return ResponseEntity.ok("Login successful!");
        } else {
            return ResponseEntity.status(401).body("Invalid username or password");
        }
    }

}
