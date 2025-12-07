package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

public class MedicalAndSickLeaveExplanationFormMapper {

    public static void updateExplanation(AccidentExplanation explanation, MedicalAndSickLeaveExplanationForm form) {
        if (explanation == null || form == null) {
            return;
        }

        MedicalExplanation medical = MedicalExplanation.builder()
            .medicalHelpProvided(form.getMedicalHelpProvided())
            .facilityName(form.getFacilityName())
            .facilityAddress(form.getFacilityAddress())
            .hospitalizationPeriod(form.getHospitalizationPeriod())
            .hospitalizationPlace(form.getHospitalizationPlace())
            .diagnosedInjury(form.getDiagnosedInjury())
            .incapacityPeriod(form.getIncapacityPeriod())
            .wasOnSickLeaveThatDay(form.getWasOnSickLeaveThatDay())
            .build();
        explanation.setMedical(medical);
    }
}

