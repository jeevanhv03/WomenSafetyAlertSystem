package com.chotu.womensafety.controller;

import com.chotu.womensafety.model.User;
import com.chotu.womensafety.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/alert")
public class AlertController {

    @Autowired
    private AlertService alertService;

    // Example endpoint to trigger an alert
    @PostMapping("/trigger")
    public String triggerAlert(@RequestBody User user,
                               @RequestParam double latitude,
                               @RequestParam double longitude,
                               @RequestParam String zoneStatus) {
        alertService.triggerAlert(user, latitude, longitude, zoneStatus);
        return "Alert triggered!";
    }
}