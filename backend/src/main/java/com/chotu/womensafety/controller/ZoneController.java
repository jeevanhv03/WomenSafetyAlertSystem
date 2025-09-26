package com.chotu.womensafety.controller;

import com.chotu.womensafety.model.Zone;
import com.chotu.womensafety.service.ZoneService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/zones")
public class ZoneController {
    @Autowired
    private ZoneService zoneService;

    @GetMapping
    public List<Zone> getZones() {
        return zoneService.getAllZones();
    }

    @PostMapping
    public Zone addZone(@RequestBody Zone zone) {
        return zoneService.saveZone(zone);
    }
}