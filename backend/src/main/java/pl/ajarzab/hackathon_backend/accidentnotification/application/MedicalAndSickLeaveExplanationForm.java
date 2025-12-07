package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalAndSickLeaveExplanationForm {
    private Boolean medicalHelpProvided;
    private String facilityName;
    private String facilityAddress;
    private String hospitalizationPeriod;
    private String hospitalizationPlace;
    private String diagnosedInjury;
    private String incapacityPeriod;
    private Boolean wasOnSickLeaveThatDay;
}

