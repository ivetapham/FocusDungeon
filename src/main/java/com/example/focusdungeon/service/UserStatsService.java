package com.example.focusdungeon.service;

import com.example.focusdungeon.model.User;
import com.example.focusdungeon.model.UserStats;
import com.example.focusdungeon.repository.UserRepository;
import com.example.focusdungeon.repository.UserStatsRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserStatsService {
    private final UserStatsRepository userStatsRepository;
    private final UserRepository userRepository;

    public UserStatsService(UserStatsRepository userStatsRepository, UserRepository userRepository) {
        this.userStatsRepository = userStatsRepository;
        this.userRepository = userRepository;
    }

    public UserStats updateUserStats(Long userId, UserStats newStats) {
        // ✅ Najdeme uživatele
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("❌ Uživatel nebyl nalezen!"));

        // ✅ Zkontrolujeme, zda má uživatel statistiky
        UserStats stats = userStatsRepository.findByUserId(userId)
                .orElseGet(() -> {
                    System.out.println("⚠ Uživatelské statistiky neexistují. Vytvářím nové...");
                    UserStats newUserStats = new UserStats();
                    newUserStats.setUser(user);
                    newUserStats.setXp(0);
                    newUserStats.setLevel(1);
                    newUserStats.setTotalFocusTime(0);
                    newUserStats.setLongestStreak(0);
                    return userStatsRepository.save(newUserStats);
                });

        // ✅ Aktualizujeme statistiky
        stats.setXp(newStats.getXp());
        stats.setLevel(newStats.getLevel());
        stats.setTotalFocusTime(newStats.getTotalFocusTime());
        stats.setLongestStreak(newStats.getLongestStreak());

        return userStatsRepository.save(stats);
    }
    public Optional<UserStats> getUserStats(Long userId) {
        return userStatsRepository.findByUserId(userId);
    }

}

