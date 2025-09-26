package com.chotu.womensafety.service;

import com.chotu.womensafety.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class AlertService {

    @Autowired
    private JavaMailSender mailSender;

    public void triggerAlert(User user, double latitude, double longitude, String message) {
        // Compose the alert email
        String subject = "Safety Alert for " + user.getName();
        String body = "User: " + user.getName() + "\n"
                    + "Location: Latitude " + latitude + ", Longitude " + longitude + "\n"
                    + "Message: " + message;

        // Set recipient email address (you may want to send to a fixed address or user.getEmail())
        String recipient = "recipient@example.com"; // Replace as needed

        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(recipient);
        mailMessage.setSubject(subject);
        mailMessage.setText(body);

        // Send the mail
        mailSender.send(mailMessage);
    }
}