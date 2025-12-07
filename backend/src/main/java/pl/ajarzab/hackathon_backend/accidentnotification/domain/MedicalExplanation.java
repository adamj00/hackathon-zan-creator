package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalExplanation {
    private Boolean medicalHelpProvided;

    @Column(length = 500)
    private String facilityName;

    @Column(length = 1000)
    private String facilityAddress;

    @Column(length = 500)
    private String hospitalizationPeriod;

    @Column(length = 500)
    private String hospitalizationPlace;

    @Column(length = 2000)
    private String diagnosedInjury;

    @Column(length = 500)
    private String incapacityPeriod;

    private Boolean wasOnSickLeaveThatDay;
}

