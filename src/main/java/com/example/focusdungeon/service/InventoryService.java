package com.example.focusdungeon.service;

import com.example.focusdungeon.model.*;
import com.example.focusdungeon.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class InventoryService {
    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private UserInventoryRepository userInventoryRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserStatsRepository userStatsRepository;

    @Transactional
    public List<UserInventory> getUserInventory(Long userId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return userInventoryRepository.findByUser(user);
    }

    @Transactional
    public void checkAndAddNewItems(Long userId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserStats userStats = userStatsRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("User stats not found"));

        List<Item> unlockedItems = itemRepository.findByUnlockXpLessThanEqual(userStats.getXp());

        for (Item item : unlockedItems) {
            Optional<UserInventory> existing = userInventoryRepository.findByUserAndItem(user, item);

            if (existing.isEmpty()) {
                UserInventory newInventory = new UserInventory();
                newInventory.setUser(user);
                newInventory.setItem(item);
                newInventory.setQuantity(1);
                newInventory.setEquipped(false);
                userInventoryRepository.save(newInventory);
            }
        }
    }

    @Transactional
    public void useItem(Long userId, Long itemId) {
        User user = userRepository.findById(userId.intValue())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Item item = itemRepository.findById(itemId.intValue())
                .orElseThrow(() -> new RuntimeException("Item not found"));

        UserInventory inventory = userInventoryRepository.findByUserAndItem(user, item)
                .orElseThrow(() -> new RuntimeException("Item not in inventory"));

        if (inventory.getQuantity() <= 0) {
            throw new RuntimeException("No items left");
        }

        if (item.isConsumable()) {
            inventory.setQuantity(inventory.getQuantity() - 1);
            applyItemEffect(user, item);
        } else {
            inventory.setEquipped(!inventory.isEquipped());
        }

        userInventoryRepository.save(inventory);
    }

    private void applyItemEffect(User user, Item item) {
        UserStats stats = userStatsRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("User stats not found"));

        // Example effects
        switch (item.getName()) {
            case "XP Boost":
                // Implement XP boost logic
                break;
            case "Time Extender":
                // Implement time extension logic
                break;
            // Add more cases as needed
        }

        userStatsRepository.save(stats);
    }
}