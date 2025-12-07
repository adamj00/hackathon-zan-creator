package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccidentExplanation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 1. Praca i przebieg zdarzenia
    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "activitiesBeforeAccident", column = @Column(name = "work_activities_before")),
        @AttributeOverride(name = "sequenceOfEvents", column = @Column(name = "work_sequence_of_events", length = 5000)),
        @AttributeOverride(name = "circumstancesDescription", column = @Column(name = "work_circumstances", length = 5000)),
        @AttributeOverride(name = "causeDescription", column = @Column(name = "work_cause_description", length = 5000))
    })
    private WorkAndCourseExplanation workAndCourse;

    @OneToOne(cascade = CascadeType.ALL)
    private MachineExplanation machine;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "usedProtectiveMeasures", column = @Column(name = "used_protective_measures")),
        @AttributeOverride(name = "protectiveMeasures", column = @Column(name = "protective_measures_list", length = 2000)),
        @AttributeOverride(name = "protectiveMeasuresFunctional", column = @Column(name = "protective_measures_functional"))
    })
    private ProtectiveMeasuresExplanation protectiveMeasures;

    // 2. Organizacja pracy + BHP + przygotowanie
    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "usedBelaying", column = @Column(name = "org_used_belaying")),
        @AttributeOverride(name = "jobCanBeDoneAlone", column = @Column(name = "org_job_can_be_done_alone")),
        @AttributeOverride(name = "jobShouldBeDoneByTwoPeople", column = @Column(name = "org_job_should_be_done_by_two"))
    })
    private OrganizationExplanation organization;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "bhpFollowed", column = @Column(name = "bhp_followed")),
        @AttributeOverride(name = "bhpViolationsDescription", column = @Column(name = "bhp_violations", length = 2000))
    })
    private BhpExplanation bhp;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "hasProfessionalPreparation", column = @Column(name = "prep_has_professional")),
        @AttributeOverride(name = "professionalPreparationDescription", column = @Column(name = "prep_professional_desc", length = 2000)),
        @AttributeOverride(name = "tookBhpTraining", column = @Column(name = "prep_took_bhp_training")),
        @AttributeOverride(name = "hasRiskAssessment", column = @Column(name = "prep_has_risk_assessment")),
        @AttributeOverride(name = "riskReductionMeasures", column = @Column(name = "prep_risk_reduction", length = 2000))
    })
    private PreparationExplanation preparation;

    // 3. Stan poszkodowanego + organy
    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "wasIntoxicated", column = @Column(name = "state_was_intoxicated")),
        @AttributeOverride(name = "wasUnderInfluence", column = @Column(name = "state_was_under_influence")),
        @AttributeOverride(name = "wasTested", column = @Column(name = "state_was_tested")),
        @AttributeOverride(name = "whoTested", column = @Column(name = "state_who_tested", length = 500))
    })
    private IntoxicationExplanation intoxication;

    @OneToMany(mappedBy = "explanation", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<AuthorityProceeding> authorityProceedings = new ArrayList<>();

    // 4. Leczenie, skutki medyczne, L4
    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "medicalHelpProvided", column = @Column(name = "medical_help_provided")),
        @AttributeOverride(name = "facilityName", column = @Column(name = "medical_facility_name", length = 500)),
        @AttributeOverride(name = "facilityAddress", column = @Column(name = "medical_facility_address", length = 1000)),
        @AttributeOverride(name = "hospitalizationPeriod", column = @Column(name = "medical_hospitalization_period", length = 500)),
        @AttributeOverride(name = "hospitalizationPlace", column = @Column(name = "medical_hospitalization_place", length = 500)),
        @AttributeOverride(name = "diagnosedInjury", column = @Column(name = "medical_diagnosed_injury", length = 2000)),
        @AttributeOverride(name = "incapacityPeriod", column = @Column(name = "medical_incapacity_period", length = 500)),
        @AttributeOverride(name = "wasOnSickLeaveThatDay", column = @Column(name = "medical_was_on_sick_leave"))
    })
    private MedicalExplanation medical;

    public boolean isCompleted() {
        // Minimalne wymagania do uznania za ukończone
        return workAndCourse != null
            && workAndCourse.getSequenceOfEvents() != null
            && !workAndCourse.getSequenceOfEvents().isBlank();
    }
}

