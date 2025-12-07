package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.MachineInvolved;

public class MachineInvolvedFormMapper {
    public static MachineInvolved toEntity(MachineInvolvedForm form) {
        if (form == null) return null;
        return MachineInvolved.builder()
                .name(form.getName())
                .type(form.getType())
                .productionDate(form.getProductionDate())
                .workingProperly(form.isWorkingProperly())
                .usedAccordingToManual(form.isUsedAccordingToManual())
                .hasCertificate(form.isHasCertificate())
                .registeredAsFixedAsset(form.isRegisteredAsFixedAsset())
                .usageDescription(form.getUsageDescription())
                .build();
    }
}

