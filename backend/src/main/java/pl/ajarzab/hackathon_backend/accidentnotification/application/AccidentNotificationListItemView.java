package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Builder;
import lombok.Value;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.NotificationStatus;

import java.time.LocalDateTime;

@Value
@Builder
public class AccidentNotificationListItemView {
    Long id;
    NotificationStatus status;
    LocalDateTime createdAt;
    LocalDateTime submittedAt;
    String accidentDate;
    String placeDescription;

    public static AccidentNotificationListItemView from(AccidentNotification notification) {
        return AccidentNotificationListItemView.builder()
                .id(notification.getId())
                .status(notification.getStatus())
                .createdAt(notification.getCreatedAt())
                .submittedAt(notification.getSubmittedAt())
                .accidentDate(notification.getAccidentDetails() != null && notification.getAccidentDetails().getAccidentDate() != null ? notification.getAccidentDetails().getAccidentDate().toString() : null)
                .placeDescription(notification.getAccidentDetails() != null ? notification.getAccidentDetails().getPlaceDescription() : null)
                .build();
    }
}
