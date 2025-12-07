package pl.ajarzab.hackathon_backend.accidentnotification.application;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;
import pl.ajarzab.hackathon_backend.accidentnotification.infrastructure.AccidentNotificationJpaRepository;

@Service
@Transactional
public class AccidentNotificationApplicationService {

    private final AccidentNotificationJpaRepository repository;

    public AccidentNotificationApplicationService(AccidentNotificationJpaRepository repository) {
        this.repository = repository;
    }

    public AccidentNotificationId createDraft(CreateAccidentNotificationCommand cmd) {
        AccidentNotification notification = AccidentNotification.builder()
                .status(NotificationStatus.DRAFT)
                .createdAt(java.time.LocalDateTime.now())
                // ...other builder fields from cmd...
                .build();
        repository.save(notification);
        return new AccidentNotificationId(notification.getId());
    }

    public void updateInjuredPerson(UpdateInjuredPersonCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.setInjuredPerson(InjuredPersonFormMapper.toEntity(cmd.getInjuredPerson()));
        repository.save(notification);
    }

    public void updateBusinessInfo(UpdateBusinessInfoCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.setBusinessInfo(BusinessInfoFormMapper.toEntity(cmd.getBusinessInfo()));
        repository.save(notification);
    }

    public void updateReporter(UpdateReporterCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.setReporter(ReporterFormMapper.toEntity(cmd.getReporter()));
        repository.save(notification);
    }

    public void updateAccidentDetails(UpdateAccidentDetailsCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.setAccidentDetails(AccidentDetailsFormMapper.toEntity(cmd.getAccidentDetails()));
        repository.save(notification);
    }

    public void addWitness(AccidentNotificationId notificationId, WitnessForm witnessForm) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        notification.addWitness(WitnessFormMapper.toEntity(witnessForm));
        repository.save(notification);
    }

    public void markWitness(AccidentNotificationId notificationId) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        notification.markWitness();
        repository.save(notification);
    }

    public void updateWitness(AccidentNotificationId notificationId, Long witnessId, WitnessForm witnessForm) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        notification.updateWitness(witnessId, WitnessFormMapper.toEntity(witnessForm));
        repository.save(notification);
    }

    public void removeWitness(AccidentNotificationId notificationId, Long witnessId) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        notification.removeWitness(witnessId);
        repository.save(notification);
    }

    public Witness getWitness(AccidentNotificationId notificationId, Long witnessId) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));
        return notification.getWitness(witnessId);
    }

    public void updateMachine(UpdateMachineCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.getAccidentDetails().setMachine(MachineInvolvedFormMapper.toEntity(cmd.getMachine()));
        repository.save(notification);
    }

    public void markMachine(AccidentNotificationId notificationId) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow();
        notification.markMachine();
        repository.save(notification);
    }

    public void submit(SubmitAccidentNotificationCommand cmd) {
        AccidentNotification notification = repository.findById(cmd.getAccidentNotificationId().getId())
                .orElseThrow();
        notification.submit();
        repository.save(notification);
    }

    public void deleteAccidentNotification(AccidentNotificationId id) {
        repository.deleteById(id.getId());
    }

    // Explanation methods
    public void updateWorkAndCourseExplanation(AccidentNotificationId notificationId, WorkAndCourseExplanationForm form) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));

        if (notification.getExplanation() == null) {
            notification.setExplanation(new AccidentExplanation());
        }

        WorkAndCourseExplanationFormMapper.updateExplanation(notification.getExplanation(), form);
        repository.save(notification);
    }

    public void updateOrganizationAndBhpExplanation(AccidentNotificationId notificationId, OrganizationAndBhpExplanationForm form) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));

        if (notification.getExplanation() == null) {
            notification.setExplanation(new AccidentExplanation());
        }

        OrganizationAndBhpExplanationFormMapper.updateExplanation(notification.getExplanation(), form);
        repository.save(notification);
    }

    public void updateStateAndAuthoritiesExplanation(AccidentNotificationId notificationId, StateAndAuthoritiesExplanationForm form) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));

        if (notification.getExplanation() == null) {
            notification.setExplanation(new AccidentExplanation());
        }

        StateAndAuthoritiesExplanationFormMapper.updateExplanation(notification.getExplanation(), form);
        repository.save(notification);
    }

    public void updateMedicalAndSickLeaveExplanation(AccidentNotificationId notificationId, MedicalAndSickLeaveExplanationForm form) {
        AccidentNotification notification = repository.findById(notificationId.getId())
                .orElseThrow(() -> new IllegalArgumentException("Notification not found"));

        if (notification.getExplanation() == null) {
            notification.setExplanation(new AccidentExplanation());
        }

        MedicalAndSickLeaveExplanationFormMapper.updateExplanation(notification.getExplanation(), form);
        repository.save(notification);
    }
}
