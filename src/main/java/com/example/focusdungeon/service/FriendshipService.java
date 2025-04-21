package com.example.focusdungeon.service;

import com.example.focusdungeon.model.Friendship;
import com.example.focusdungeon.model.FriendshipStatus;
import com.example.focusdungeon.model.User;
import com.example.focusdungeon.repository.FriendshipRepository;
import com.example.focusdungeon.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FriendshipService {
    private final FriendshipRepository friendshipRepository;
    private final UserRepository userRepository;

    public FriendshipService(FriendshipRepository friendshipRepository, UserRepository userRepository) {
        this.friendshipRepository = friendshipRepository;
        this.userRepository = userRepository;
    }
    public Friendship sendFriendRequest(Long userId, Long friendId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        User friend = userRepository.findById(friendId.intValue())
                .orElseThrow(() -> new IllegalArgumentException("Friend not found"));

        Friendship friendship = new Friendship();
        friendship.setUser(user);
        friendship.setFriend(friend);
        friendship.setStatus(FriendshipStatus.PENDING);
        friendship.setCreatedAt(LocalDateTime.now());

        return friendshipRepository.save(friendship);
    }

    public Friendship acceptFriendRequest(Long friendshipId) {
        Friendship friendship = friendshipRepository.findById(friendshipId)
                .orElseThrow(() -> new IllegalArgumentException("Friendship not found"));

        friendship.setStatus(FriendshipStatus.ACCEPTED);
        return friendshipRepository.save(friendship);
    }

    public List<Friendship> getFriends(User user) {
        return friendshipRepository.findByUserAndStatus(user, FriendshipStatus.ACCEPTED);
    }
    public void removeFriend(Long userId, Long friendId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        User friend = userRepository.findById(friendId.intValue())
                .orElseThrow(() -> new IllegalArgumentException("Friend not found"));

        Friendship friendship = friendshipRepository.findByUserAndFriendOrFriendAndUser(
                user, friend, friend, user
        ).orElseThrow(() -> new IllegalArgumentException("Friendship not found"));

        friendshipRepository.delete(friendship);
    }
    public List<Friendship> getPendingFriendRequests(Long userId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return friendshipRepository.findByFriendAndStatus(user, FriendshipStatus.PENDING);
    }
}