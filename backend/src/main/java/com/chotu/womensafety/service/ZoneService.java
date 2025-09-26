package com.chotu.womensafety.service;

import com.chotu.womensafety.model.Zone;
import com.chotu.womensafety.repository.ZoneRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ZoneService {
    @Autowired
    private ZoneRepository zoneRepository;

    public List<Zone> getAllZones() {
        return zoneRepository.findAll();
    }

    public Zone saveZone(Zone zone) {
        return zoneRepository.save(zone);
    }
}