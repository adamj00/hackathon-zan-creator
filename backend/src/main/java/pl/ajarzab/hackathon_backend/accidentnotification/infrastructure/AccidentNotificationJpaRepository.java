package pl.ajarzab.hackathon_backend.accidentnotification.infrastructure;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;

@Repository
public interface AccidentNotificationJpaRepository extends JpaRepository<AccidentNotification, Long> {
}

