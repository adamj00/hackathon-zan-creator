package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import java.util.List;
import java.util.Optional;

public interface AccidentNotificationRepository {
    AccidentNotification save(AccidentNotification notification);
    Optional<AccidentNotification> findById(Long id);
    List<AccidentNotification> findAll();
    List<AccidentNotification> findByStatus(NotificationStatus status);
    void delete(Long id);
}

