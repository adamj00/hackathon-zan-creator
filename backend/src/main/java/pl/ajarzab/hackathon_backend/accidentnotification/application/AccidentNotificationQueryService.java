package pl.ajarzab.hackathon_backend.accidentnotification.application;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;
import pl.ajarzab.hackathon_backend.accidentnotification.infrastructure.AccidentNotificationJpaRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class AccidentNotificationQueryService {
    private final AccidentNotificationJpaRepository repository;
    private final AdditionalDocumentsService additionalDocumentsService;

    public AccidentNotificationQueryService(AccidentNotificationJpaRepository repository,
                                           AdditionalDocumentsService additionalDocumentsService) {
        this.repository = repository;
        this.additionalDocumentsService = additionalDocumentsService;
    }

    public AccidentNotificationView getById(AccidentNotificationId id) {
        AccidentNotification notification = repository.findById(id.getId()).orElseThrow();
        return AccidentNotificationView.from(notification);
    }

    public AccidentNotificationView findById(Long id) {
        AccidentNotification notification = repository.findById(id).orElse(null);
        if (notification == null) return null;
        return AccidentNotificationView.from(notification);
    }

    public List<AccidentNotificationListItemView> listForCurrentUser() {
        // TODO: pobieranie po użytkowniku, na razie zwraca wszystkie
        return repository.findAll().stream()
                .map(AccidentNotificationListItemView::from)
                .collect(Collectors.toList());
    }

    public FormProgressView getFormProgress(AccidentNotificationId id) {
        AccidentNotification notification = repository.findById(id.getId()).orElseThrow();
        return FormProgressView.from(notification);
    }

    public AccidentNotificationSummaryView getSummary(AccidentNotificationId id) {
        AccidentNotification notification = repository.findById(id.getId()).orElseThrow();
        List<AdditionalDocumentView> additionalDocuments = additionalDocumentsService.calculateFor(notification);
        return AccidentNotificationSummaryView.from(notification, additionalDocuments);
    }

    public AccidentExplanationView getExplanation(AccidentNotificationId id) {
        AccidentNotification notification = repository.findById(id.getId()).orElseThrow();
        return AccidentExplanationView.from(notification.getExplanation());
    }
}
