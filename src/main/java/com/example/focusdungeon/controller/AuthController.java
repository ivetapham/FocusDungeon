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
    public ResponseEntity<Map<String, Object>> register(@RequestBody UserRegistrationRequest request) {
        String username = request.getUsername();
        String email = request.getEmail();
        String password = request.getPassword();

        try {
            if (userService.findUserByUsername(username).isPresent()) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "Username already exists!"
                ));
            }

            if (userService.findUserByEmail(email).isPresent()) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "Email already registered!"
                ));
            }

            User user = userService.registerUser(username, email, password);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "User registered successfully!",
                    "username", user.getUsername()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "success", false,
                    "message", "Internal server error: " + e.getMessage()
            ));
        }
    }



    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<User> userOptional = userService.findUserByUsername(username);

        if (userOptional.isPresent() && userService.authenticate(username, password)) {
            User user = userOptional.get();
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Login successful!",
                    "username", user.getUsername()
            ));
        } else {
            return ResponseEntity.status(401).body(Map.of(
                    "success", false,
                    "message", "Invalid username or password"
            ));
        }
    }


}