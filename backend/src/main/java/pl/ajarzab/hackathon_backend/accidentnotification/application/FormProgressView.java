package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Builder;
import lombok.Value;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;

@Value
@Builder
public class FormProgressView {
    boolean injuredPersonCompleted;
    boolean businessInfoCompleted;
    boolean reporterCompleted;
    boolean accidentDetailsCompleted;
    boolean machineCompleted;
    boolean witnessesCompleted;
    boolean proceedingCompleted;
    boolean explanationCompleted;
    boolean allCompleted;

    public static FormProgressView from(AccidentNotification notification) {
        boolean injuredPersonCompleted = notification.getInjuredPerson() != null;
        boolean businessInfoCompleted = notification.getBusinessInfo() != null;
        boolean reporterCompleted = notification.getReporter() != null;
        boolean accidentDetailsCompleted = notification.getAccidentDetails() != null;
        boolean machineCompleted = notification.isMachineMarked() ;
        boolean witnessesCompleted =  notification.isWitnessMarked();
        boolean proceedingCompleted = notification.getAccidentDetails() != null;
        boolean explanationCompleted = notification.getExplanation() != null && notification.getExplanation().isCompleted();
        boolean allCompleted = injuredPersonCompleted && businessInfoCompleted && reporterCompleted && accidentDetailsCompleted && machineCompleted && witnessesCompleted && proceedingCompleted && explanationCompleted;
        return FormProgressView.builder()
                .injuredPersonCompleted(injuredPersonCompleted)
                .businessInfoCompleted(businessInfoCompleted)
                .reporterCompleted(reporterCompleted)
                .accidentDetailsCompleted(accidentDetailsCompleted)
                .machineCompleted(machineCompleted)
                .witnessesCompleted(witnessesCompleted)
                .proceedingCompleted(proceedingCompleted)
                .explanationCompleted(explanationCompleted)
                .allCompleted(allCompleted)
                .build();
    }
}
