package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentDetails;

public class AccidentDetailsDtoMapper {
    public static AccidentDetailsDto fromEntity(AccidentDetails entity) {
        if (entity == null) return null;
        return AccidentDetailsDto.builder()
                .accidentDate(entity.getAccidentDate() != null ? entity.getAccidentDate().toString() : null)
                .accidentTime(entity.getAccidentTime() != null ? entity.getAccidentTime().toString() : null)
                .placeDescription(entity.getPlaceDescription())
                .plannedWorkStartTime(entity.getPlannedWorkStartTime() != null ? entity.getPlannedWorkStartTime().toString() : null)
                .plannedWorkEndTime(entity.getPlannedWorkEndTime() != null ? entity.getPlannedWorkEndTime().toString() : null)
                .injuriesDescription(entity.getInjuriesDescription())
                .circumstancesDescription(entity.getCircumstancesDescription())
                .causeDescription(entity.getCauseDescription())
                .medicalHelp(MedicalHelpDtoMapper.fromEntity(entity.getMedicalHelp()))
                .proceeding(ProceedingInfoDtoMapper.fromEntity(entity.getProceeding()))
                .machineInvolved(entity.isMachineInvolved())
                .machine(MachineInvolvedDtoMapper.fromEntity(entity.getMachine()))
                .build();
    }
}

