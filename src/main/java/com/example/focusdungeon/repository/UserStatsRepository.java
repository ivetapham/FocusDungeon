package com.example.focusdungeon.repository;

import com.example.focusdungeon.model.UserStats;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserStatsRepository extends JpaRepository<UserStats, Integer> {
    Optional<UserStats> findByUserId(int userId);
}
