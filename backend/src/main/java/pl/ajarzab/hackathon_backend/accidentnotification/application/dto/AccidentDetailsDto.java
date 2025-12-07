package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class AccidentDetailsDto {
    String accidentDate;
    String accidentTime;
    String placeDescription;
    String plannedWorkStartTime;
    String plannedWorkEndTime;
    String injuriesDescription;
    String circumstancesDescription;
    String causeDescription;
    MedicalHelpDto medicalHelp;
    ProceedingInfoDto proceeding;
    boolean machineInvolved;
    MachineInvolvedDto machine;
}

