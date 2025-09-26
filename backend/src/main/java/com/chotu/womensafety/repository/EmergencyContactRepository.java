package com.chotu.womensafety.repository;

import com.chotu.womensafety.model.EmergencyContact;
import com.chotu.womensafety.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmergencyContactRepository extends JpaRepository<EmergencyContact, Long> {
    List<EmergencyContact> findByUser(User user);
}