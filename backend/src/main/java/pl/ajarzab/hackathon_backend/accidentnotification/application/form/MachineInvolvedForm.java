package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class MachineInvolvedForm {
    private String name;
    private String type;
    private java.time.LocalDate productionDate;
    private boolean workingProperly;
    private boolean usedAccordingToManual;
    private boolean hasCertificate;
    private boolean registeredAsFixedAsset;
    private String usageDescription;
}
