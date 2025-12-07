package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

public class OrganizationAndBhpExplanationFormMapper {

    public static void updateExplanation(AccidentExplanation explanation, OrganizationAndBhpExplanationForm form) {
        if (explanation == null || form == null) {
            return;
        }

        // Organization
        OrganizationExplanation organization = OrganizationExplanation.builder()
            .usedBelaying(form.getUsedBelaying())
            .jobCanBeDoneAlone(form.getJobCanBeDoneAlone())
            .jobShouldBeDoneByTwoPeople(form.getJobShouldBeDoneByTwoPeople())
            .build();
        explanation.setOrganization(organization);

        // BHP
        BhpExplanation bhp = BhpExplanation.builder()
            .bhpFollowed(form.getBhpFollowed())
            .bhpViolationsDescription(form.getBhpViolationsDescription())
            .build();
        explanation.setBhp(bhp);

        // Preparation
        PreparationExplanation preparation = PreparationExplanation.builder()
            .hasProfessionalPreparation(form.getHasProfessionalPreparation())
            .professionalPreparationDescription(form.getProfessionalPreparationDescription())
            .tookBhpTraining(form.getTookBhpTraining())
            .hasRiskAssessment(form.getHasRiskAssessment())
            .riskReductionMeasures(form.getRiskReductionMeasures())
            .build();
        explanation.setPreparation(preparation);
    }
}

