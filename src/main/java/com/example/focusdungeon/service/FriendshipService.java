package com.example.focusdungeon.service;

import com.example.focusdungeon.model.Friendship;
import com.example.focusdungeon.model.FriendshipStatus;
import com.example.focusdungeon.model.User;
import com.example.focusdungeon.repository.FriendshipRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FriendshipService {

    private final FriendshipRepository friendshipRepository;

    public FriendshipService(FriendshipRepository friendshipRepository) {
        this.friendshipRepository = friendshipRepository;
    }

    public List<Friendship> getFriends(User user) {
        return friendshipRepository.findByUserAndStatus(user, FriendshipStatus.ACCEPTED);
    }

    public Optional<Friendship> getFriendship(User user, User friend) {
        return friendshipRepository.findByUserAndFriend(user, friend);
    }

    public Friendship sendFriendRequest(User user, User friend) {
        if (friendshipRepository.findByUserAndFriend(user, friend).isPresent()) {
            throw new IllegalArgumentException("Friend request already sent.");
        }

        Friendship friendship = new Friendship();
        friendship.setUser(user);
        friendship.setFriend(friend);
        friendship.setStatus(FriendshipStatus.PENDING);

        return friendshipRepository.save(friendship);
    }

    public Friendship acceptFriendRequest(Friendship friendship) {
        friendship.setStatus(FriendshipStatus.ACCEPTED);
        return friendshipRepository.save(friendship);
    }
}
