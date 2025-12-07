package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;
import pl.ajarzab.hackathon_backend.accidentnotification.application.MachineInvolvedForm;
import pl.ajarzab.hackathon_backend.accidentnotification.application.MedicalHelpForm;
import pl.ajarzab.hackathon_backend.accidentnotification.application.ProceedingInfoForm;

@Data
public class AccidentDetailsForm {
    private java.time.LocalDate accidentDate;
    private java.time.LocalTime accidentTime;
    private String placeDescription;
    private java.time.LocalTime plannedWorkStartTime;
    private java.time.LocalTime plannedWorkEndTime;
    private String injuriesDescription;
    private String circumstancesDescription;
    private String causeDescription;
    private MedicalHelpForm medicalHelp;
    private ProceedingInfoForm proceeding;
    private boolean machineInvolved;
    private MachineInvolvedForm machine;
}
