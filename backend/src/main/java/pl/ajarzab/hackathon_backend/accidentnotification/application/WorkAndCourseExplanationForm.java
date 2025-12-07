package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkAndCourseExplanationForm {
    private String activitiesBeforeAccident;
    private String sequenceOfEvents;
    private String circumstancesDescription;
    private String causeDescription;

    // Maszyny
    private Boolean usedMachine;
    private MachineDataForm machine;

    // Środki ochrony
    private Boolean usedProtectiveMeasures;
    private String protectiveMeasures;
    private Boolean protectiveMeasuresFunctional;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MachineDataForm {
        private String name;
        private String type;
        private LocalDate productionDate;
        private Boolean workingProperly;
        private Boolean usedAccordingToManual;
        private Boolean hasCertificate;
        private Boolean registeredAsFixedAsset;
        private String usageDescription;
    }
}

