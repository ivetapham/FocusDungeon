package com.example.focusdungeon.controller;

import com.example.focusdungeon.model.UserInventory;
import com.example.focusdungeon.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {
    @Autowired
    private InventoryService inventoryService;

    @GetMapping("/{userId}")
    public ResponseEntity<List<UserInventory>> getUserInventory(@PathVariable int userId) {
        inventoryService.checkAndAddNewItems(Long.valueOf(userId));
        List<UserInventory> inventory = inventoryService.getUserInventory(Long.valueOf(userId));
        return ResponseEntity.ok(inventory);
    }

    @PostMapping("/use/{userId}/{itemId}")
    public ResponseEntity<?> useItem(@PathVariable int userId, @PathVariable int itemId) {
        inventoryService.useItem(Long.valueOf(userId), Long.valueOf(itemId));
        return ResponseEntity.ok().build();
    }
}