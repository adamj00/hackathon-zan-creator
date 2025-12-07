package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizationAndBhpExplanationForm {
    // Asekuracja / organizacja
    private Boolean usedBelaying;
    private Boolean jobCanBeDoneAlone;
    private Boolean jobShouldBeDoneByTwoPeople;

    // BHP
    private Boolean bhpFollowed;
    private String bhpViolationsDescription;

    // Przygotowanie i szkolenia
    private Boolean hasProfessionalPreparation;
    private String professionalPreparationDescription;
    private Boolean tookBhpTraining;
    private Boolean hasRiskAssessment;
    private String riskReductionMeasures;
}

