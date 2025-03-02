package com.example.focusdungeon.controller;

import com.example.focusdungeon.model.Friendship;
import com.example.focusdungeon.model.User;
import com.example.focusdungeon.service.FriendshipService;
import com.example.focusdungeon.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/friends")
public class FriendshipController {

    private final FriendshipService friendshipService;
    private final UserService userService;

    public FriendshipController(FriendshipService friendshipService, UserService userService) {
        this.friendshipService = friendshipService;
        this.userService = userService;
    }

    @PostMapping("/add")
    public ResponseEntity<?> sendFriendRequest(@RequestParam String username, @RequestParam String friendUsername) {
        Optional<User> user = userService.findUserByUsername(username);
        Optional<User> friend = userService.findUserByUsername(friendUsername);

        if (user.isPresent() && friend.isPresent()) {
            Friendship friendship = friendshipService.sendFriendRequest(user.get(), friend.get());
            return ResponseEntity.ok(friendship);
        }

        return ResponseEntity.badRequest().body("User not found.");
    }

    @GetMapping("/{username}")
    public ResponseEntity<List<Friendship>> getFriends(@PathVariable String username) {
        Optional<User> user = userService.findUserByUsername(username);
        return user.map(value -> ResponseEntity.ok(friendshipService.getFriends(value)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
