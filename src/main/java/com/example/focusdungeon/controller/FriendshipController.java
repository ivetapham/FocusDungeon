package com.example.focusdungeon.controller;

import com.example.focusdungeon.model.Friendship;
import com.example.focusdungeon.model.User;
import com.example.focusdungeon.service.FriendshipService;
import com.example.focusdungeon.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/friends")
public class FriendshipController {
    private final FriendshipService friendshipService;
    private UserService userService;

    public FriendshipController(FriendshipService friendshipService) {
        this.friendshipService = friendshipService;
    }

    @PostMapping("/request")
    public Friendship sendFriendRequest(@RequestParam Long friendId, Principal principal) {
        Long userId = getUserIdFromPrincipal(principal);
        return friendshipService.sendFriendRequest(userId, friendId);
    }

    @PostMapping("/accept")
    public Friendship acceptFriendRequest(@RequestParam Long friendshipId) {
        return friendshipService.acceptFriendRequest(friendshipId);
    }
    @GetMapping
    public List<Friendship> getFriends(Principal principal) {
        int userId = getUserIdFromPrincipal(principal).intValue();
        User user = userService.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found with ID: " + userId));
        return friendshipService.getFriends(user);
    }

    private Long getUserIdFromPrincipal(Principal principal) {
        // Replace with actual logic to fetch user ID from Principal
        return 1L;
    }
}