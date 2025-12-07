package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccidentExplanationView {
    private WorkAndCourseView workAndCourse;
    private OrganizationAndBhpView organizationAndBhp;
    private StateAndAuthoritiesView stateAndAuthorities;
    private MedicalAndSickLeaveView medicalAndSickLeave;

    public static AccidentExplanationView from(AccidentExplanation explanation) {
        if (explanation == null) {
            return AccidentExplanationView.builder().build();
        }

        return AccidentExplanationView.builder()
            .workAndCourse(WorkAndCourseView.from(explanation))
            .organizationAndBhp(OrganizationAndBhpView.from(explanation))
            .stateAndAuthorities(StateAndAuthoritiesView.from(explanation))
            .medicalAndSickLeave(MedicalAndSickLeaveView.from(explanation))
            .build();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class WorkAndCourseView {
        private String activitiesBeforeAccident;
        private String sequenceOfEvents;
        private String circumstancesDescription;
        private String causeDescription;
        private Boolean usedMachine;
        private MachineDataView machine;
        private Boolean usedProtectiveMeasures;
        private String protectiveMeasures;
        private Boolean protectiveMeasuresFunctional;

        public static WorkAndCourseView from(AccidentExplanation explanation) {
            WorkAndCourseExplanation wc = explanation.getWorkAndCourse();
            MachineExplanation machine = explanation.getMachine();
            ProtectiveMeasuresExplanation pm = explanation.getProtectiveMeasures();

            return WorkAndCourseView.builder()
                .activitiesBeforeAccident(wc != null ? wc.getActivitiesBeforeAccident() : null)
                .sequenceOfEvents(wc != null ? wc.getSequenceOfEvents() : null)
                .circumstancesDescription(wc != null ? wc.getCircumstancesDescription() : null)
                .causeDescription(wc != null ? wc.getCauseDescription() : null)
                .usedMachine(machine != null ? machine.getUsedMachine() : null)
                .machine(machine != null ? MachineDataView.from(machine) : null)
                .usedProtectiveMeasures(pm != null ? pm.getUsedProtectiveMeasures() : null)
                .protectiveMeasures(pm != null ? pm.getProtectiveMeasures() : null)
                .protectiveMeasuresFunctional(pm != null ? pm.getProtectiveMeasuresFunctional() : null)
                .build();
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MachineDataView {
        private String name;
        private String type;
        private LocalDate productionDate;
        private Boolean workingProperly;
        private Boolean usedAccordingToManual;
        private Boolean hasCertificate;
        private Boolean registeredAsFixedAsset;
        private String usageDescription;

        public static MachineDataView from(MachineExplanation machine) {
            if (machine == null) {
                return null;
            }
            return MachineDataView.builder()
                .name(machine.getName())
                .type(machine.getType())
                .productionDate(machine.getProductionDate())
                .workingProperly(machine.getWorkingProperly())
                .usedAccordingToManual(machine.getUsedAccordingToManual())
                .hasCertificate(machine.getHasCertificate())
                .registeredAsFixedAsset(machine.getRegisteredAsFixedAsset())
                .usageDescription(machine.getUsageDescription())
                .build();
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class OrganizationAndBhpView {
        private Boolean usedBelaying;
        private Boolean jobCanBeDoneAlone;
        private Boolean jobShouldBeDoneByTwoPeople;
        private Boolean bhpFollowed;
        private String bhpViolationsDescription;
        private Boolean hasProfessionalPreparation;
        private String professionalPreparationDescription;
        private Boolean tookBhpTraining;
        private Boolean hasRiskAssessment;
        private String riskReductionMeasures;

        public static OrganizationAndBhpView from(AccidentExplanation explanation) {
            OrganizationExplanation org = explanation.getOrganization();
            BhpExplanation bhp = explanation.getBhp();
            PreparationExplanation prep = explanation.getPreparation();

            return OrganizationAndBhpView.builder()
                .usedBelaying(org != null ? org.getUsedBelaying() : null)
                .jobCanBeDoneAlone(org != null ? org.getJobCanBeDoneAlone() : null)
                .jobShouldBeDoneByTwoPeople(org != null ? org.getJobShouldBeDoneByTwoPeople() : null)
                .bhpFollowed(bhp != null ? bhp.getBhpFollowed() : null)
                .bhpViolationsDescription(bhp != null ? bhp.getBhpViolationsDescription() : null)
                .hasProfessionalPreparation(prep != null ? prep.getHasProfessionalPreparation() : null)
                .professionalPreparationDescription(prep != null ? prep.getProfessionalPreparationDescription() : null)
                .tookBhpTraining(prep != null ? prep.getTookBhpTraining() : null)
                .hasRiskAssessment(prep != null ? prep.getHasRiskAssessment() : null)
                .riskReductionMeasures(prep != null ? prep.getRiskReductionMeasures() : null)
                .build();
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StateAndAuthoritiesView {
        private Boolean wasIntoxicated;
        private Boolean wasUnderInfluence;
        private Boolean wasTested;
        private String whoTested;
        private Boolean authoritiesInvolved;
        private List<AuthorityProceedingView> authorityProceedings;

        public static StateAndAuthoritiesView from(AccidentExplanation explanation) {
            IntoxicationExplanation intox = explanation.getIntoxication();
            List<AuthorityProceeding> proceedings = explanation.getAuthorityProceedings();

            return StateAndAuthoritiesView.builder()
                .wasIntoxicated(intox != null ? intox.getWasIntoxicated() : null)
                .wasUnderInfluence(intox != null ? intox.getWasUnderInfluence() : null)
                .wasTested(intox != null ? intox.getWasTested() : null)
                .whoTested(intox != null ? intox.getWhoTested() : null)
                .authoritiesInvolved(proceedings != null && !proceedings.isEmpty())
                .authorityProceedings(proceedings != null
                    ? proceedings.stream().map(AuthorityProceedingView::from).collect(Collectors.toList())
                    : Collections.emptyList())
                .build();
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AuthorityProceedingView {
        private Long id;
        private AuthorityType authorityType;
        private String authorityName;
        private Address authorityAddress;
        private String caseNumber;
        private ProceedingStatus status;

        public static AuthorityProceedingView from(AuthorityProceeding proceeding) {
            return AuthorityProceedingView.builder()
                .id(proceeding.getId())
                .authorityType(proceeding.getAuthorityType())
                .authorityName(proceeding.getAuthorityName())
                .authorityAddress(proceeding.getAuthorityAddress())
                .caseNumber(proceeding.getCaseNumber())
                .status(proceeding.getStatus())
                .build();
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MedicalAndSickLeaveView {
        private Boolean medicalHelpProvided;
        private String facilityName;
        private String facilityAddress;
        private String hospitalizationPeriod;
        private String hospitalizationPlace;
        private String diagnosedInjury;
        private String incapacityPeriod;
        private Boolean wasOnSickLeaveThatDay;

        public static MedicalAndSickLeaveView from(AccidentExplanation explanation) {
            MedicalExplanation med = explanation.getMedical();

            return MedicalAndSickLeaveView.builder()
                .medicalHelpProvided(med != null ? med.getMedicalHelpProvided() : null)
                .facilityName(med != null ? med.getFacilityName() : null)
                .facilityAddress(med != null ? med.getFacilityAddress() : null)
                .hospitalizationPeriod(med != null ? med.getHospitalizationPeriod() : null)
                .hospitalizationPlace(med != null ? med.getHospitalizationPlace() : null)
                .diagnosedInjury(med != null ? med.getDiagnosedInjury() : null)
                .incapacityPeriod(med != null ? med.getIncapacityPeriod() : null)
                .wasOnSickLeaveThatDay(med != null ? med.getWasOnSickLeaveThatDay() : null)
                .build();
        }
    }
}

