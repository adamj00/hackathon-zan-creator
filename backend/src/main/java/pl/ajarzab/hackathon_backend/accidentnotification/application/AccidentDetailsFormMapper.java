package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

public class AccidentDetailsFormMapper {
    public static AccidentDetails toEntity(AccidentDetailsForm form) {
        if (form == null) return null;
        return AccidentDetails.builder()
                .accidentDate(form.getAccidentDate())
                .accidentTime(form.getAccidentTime())
                .placeDescription(form.getPlaceDescription())
                .plannedWorkStartTime(form.getPlannedWorkStartTime())
                .plannedWorkEndTime(form.getPlannedWorkEndTime())
                .injuriesDescription(form.getInjuriesDescription())
                .circumstancesDescription(form.getCircumstancesDescription())
                .causeDescription(form.getCauseDescription())
                .medicalHelp(MedicalHelpFormMapper.toEntity(form.getMedicalHelp()))
                .proceeding(ProceedingInfoFormMapper.toEntity(form.getProceeding()))
                .machineInvolved(form.isMachineInvolved())
                .machine(MachineInvolvedFormMapper.toEntity(form.getMachine()))
                .build();
    }
}

