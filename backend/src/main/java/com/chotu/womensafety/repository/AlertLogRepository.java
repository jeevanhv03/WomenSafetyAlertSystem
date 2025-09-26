package com.chotu.womensafety.repository;

import com.chotu.womensafety.model.AlertLog;
import com.chotu.womensafety.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AlertLogRepository extends JpaRepository<AlertLog, Long> {
    List<AlertLog> findByUser(User user);
}