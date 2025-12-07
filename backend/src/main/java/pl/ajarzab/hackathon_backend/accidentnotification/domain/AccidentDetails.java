package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccidentDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate accidentDate;
    private LocalTime accidentTime;
    private String placeDescription;
    private LocalTime plannedWorkStartTime;
    private LocalTime plannedWorkEndTime;
    private String injuriesDescription;
    private String circumstancesDescription;
    private String causeDescription;
    @OneToOne(cascade = CascadeType.ALL)
    private MedicalHelp medicalHelp;
    @OneToOne(cascade = CascadeType.ALL)
    private ProceedingInfo proceeding;
    private boolean machineInvolved;
    @OneToOne(cascade = CascadeType.ALL)
    private MachineInvolved machine;
}
