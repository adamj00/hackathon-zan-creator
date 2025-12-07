package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Builder;
import lombok.Value;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.NotificationStatus;

import java.util.List;

@Value
@Builder
public class AccidentNotificationSummaryView {
    // Accident notification summary with additional documents
    Long id;
    NotificationStatus status;
    String injuredPersonSummary;
    String businessInfoSummary;
    String reporterSummary;
    String accidentDetailsSummary;
    String machineSummary;
    String proceedingSummary;
    boolean isReadyToSubmit;
    List<AdditionalDocumentView> additionalDocuments;

    public static AccidentNotificationSummaryView from(AccidentNotification notification, List<AdditionalDocumentView> additionalDocuments) {
        String injuredPersonSummary = notification.getInjuredPerson() != null ? notification.getInjuredPerson().getFirstName() + " " + notification.getInjuredPerson().getLastName() : "";
        String businessInfoSummary = notification.getBusinessInfo() != null ? notification.getBusinessInfo().getBusinessAddress() != null ? notification.getBusinessInfo().getBusinessAddress().getCity() : "" : "";
        String reporterSummary = notification.getReporter() != null ? notification.getReporter().getFirstName() + " " + notification.getReporter().getLastName() : "";
        String accidentDetailsSummary = notification.getAccidentDetails() != null ? notification.getAccidentDetails().getPlaceDescription() : "";
        String machineSummary = notification.getAccidentDetails() != null && notification.getAccidentDetails().getMachine() != null ? notification.getAccidentDetails().getMachine().getName() : "brak";
        String proceedingSummary = notification.getAccidentDetails() != null && notification.getAccidentDetails().getProceeding() != null ? notification.getAccidentDetails().getProceeding().getAuthorityName() : "";
        boolean isReadyToSubmit = notification.getStatus() == NotificationStatus.DRAFT;
        return new AccidentNotificationSummaryView(
                notification.getId(),
                notification.getStatus(),
                injuredPersonSummary,
                businessInfoSummary,
                reporterSummary,
                accidentDetailsSummary,
                machineSummary,
                proceedingSummary,
                isReadyToSubmit,
                additionalDocuments
        );
    }
}
