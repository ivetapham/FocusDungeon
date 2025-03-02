package com.example.focusdungeon.controller;

import com.example.focusdungeon.model.UserStats;
import com.example.focusdungeon.service.UserStatsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Optional;

@RestController
@RequestMapping("/api/user/stats")
public class UserStatsController {

    private final UserStatsService userStatsService;

    public UserStatsController(UserStatsService userStatsService) {
        this.userStatsService = userStatsService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserStats(@PathVariable Long userId) {
        Optional<UserStats> stats = userStatsService.getUserStats(userId);
        return stats.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{userId}")
    public ResponseEntity<?> updateUserStats(@PathVariable Long userId, @RequestBody UserStats newStats, Principal principal) {
        try {
            UserStats updatedStats = userStatsService.updateUserStats(userId, newStats);
            return ResponseEntity.ok(updatedStats);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
