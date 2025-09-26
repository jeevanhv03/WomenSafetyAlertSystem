package com.chotu.womensafety.repository;

import com.chotu.womensafety.model.Zone;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ZoneRepository extends JpaRepository<Zone, Long> {
    // add custom queries if needed
}